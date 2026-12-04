const {
  app,
  BrowserWindow,
  globalShortcut,
  ipcMain,
  screen,
  Tray,
  Menu,
  nativeImage,
  shell,
} = require('electron');
const fs = require('fs');
const http = require('http');
const path = require('path');

/**
 * Trident's External MDT — Full-Parity Anti-Cheat Safe Desktop Overlay
 * --------------------------------------------------------------------
 * Runs the EXACT same React + Tailwind MDT application seen in the web preview,
 * served locally from app/ over 127.0.0.1 with atomic persistent disk storage
 * in %APPDATA%\TridentsExternalMDT\mdt-storage.json so NOTHING is ever lost
 * across sessions or portable .EXE launches.
 */

app.setName('TridentsExternalMDT');

let mainWindow = null;
let tray = null;
let appIcon = null;
let localServer = null;
let localAppUrl = null;
let isOpen = false;
let passthroughEnabled = false;
let streamerModeEnabled = false;
let showSideTabWhenHidden = true;

// =========================================================================
// 1. ATOMIC PERSISTENT DISK STORAGE (%APPDATA%\TridentsExternalMDT)
// =========================================================================
let storageData = {};
let storagePath = null;
let saveTimer = null;

function getStorageFilePath() {
  if (!storagePath) {
    const dir = app.getPath('userData');
    fs.mkdirSync(dir, { recursive: true });
    storagePath = path.join(dir, 'mdt-storage.json');
  }
  return storagePath;
}

function loadPersistentStorage() {
  const filePath = getStorageFilePath();
  if (fs.existsSync(filePath)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(filePath, 'utf8'));
      if (parsed && typeof parsed === 'object') {
        storageData = parsed;
      }
    } catch (err) {
      console.warn("[Trident's MDT] Failed reading saved storage:", err);
      storageData = {};
    }
  } else {
    // First-ever launch: seed from app/seed-state.json captured at ZIP export time
    const seedPath = path.join(__dirname, '..', 'app', 'seed-state.json');
    if (fs.existsSync(seedPath)) {
      try {
        const seed = JSON.parse(fs.readFileSync(seedPath, 'utf8'));
        if (seed && typeof seed === 'object') {
          storageData = seed;
          flushStorageToDisk();
        }
      } catch {
        storageData = {};
      }
    }
  }

  try {
    streamerModeEnabled = storageData['tactical_mdt_streamer_mode_v1'] === 'true';
  } catch {
    streamerModeEnabled = false;
  }
}

function flushStorageToDisk() {
  if (saveTimer) {
    clearTimeout(saveTimer);
    saveTimer = null;
  }
  try {
    const filePath = getStorageFilePath();
    const tmpPath = filePath + '.tmp';
    fs.writeFileSync(tmpPath, JSON.stringify(storageData, null, 2), 'utf8');
    fs.renameSync(tmpPath, filePath);
  } catch (err) {
    console.warn("[Trident's MDT] Failed saving storage:", err);
  }
}

function scheduleStorageFlush() {
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    flushStorageToDisk();
  }, 120);
}

// =========================================================================
// 2. BUILT-IN LOCAL STATIC SERVER FOR FULL REACT/TAILWIND APP (127.0.0.1)
// =========================================================================
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
};

function startLocalAppServer() {
  return new Promise((resolve, reject) => {
    const appDir = path.resolve(__dirname, '..', 'app');
    const server = http.createServer((req, res) => {
      try {
        const rawUrl = (req.url || '/').split('?')[0];
        const decoded = decodeURIComponent(rawUrl === '/' ? '/index.html' : rawUrl);
        const safeRel = path.normalize(decoded).replace(/^([.][.][\\/])+/, '').replace(/^[\\/]+/, '');
        let filePath = path.join(appDir, safeRel || 'index.html');

        if (!filePath.startsWith(appDir) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
          filePath = path.join(appDir, 'index.html');
        }

        const ext = path.extname(filePath).toLowerCase();
        res.writeHead(200, {
          'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
          'Cache-Control': 'no-cache',
        });
        fs.createReadStream(filePath).pipe(res);
      } catch {
        res.writeHead(500);
        res.end('Internal Error');
      }
    });

    const tryListen = (port) => {
      server.once('error', (err) => {
        if (err && err.code === 'EADDRINUSE' && port !== 0) {
          tryListen(0);
        } else {
          reject(err);
        }
      });
      server.listen(port, '127.0.0.1', () => {
        const addr = server.address();
        localServer = server;
        localAppUrl = 'http://127.0.0.1:' + addr.port + '/';
        resolve(localAppUrl);
      });
    };

    tryListen(41973);
  });
}

// =========================================================================
// 3. TRAY ICON, WINDOW GEOMETRY & GLOBAL HOTKEYS
// =========================================================================
function createTridentIcon() {
  const size = 16;
  const buf = Buffer.alloc(size * size * 4);
  const setPx = (x, y, r, g, b, a) => {
    if (x < 0 || y < 0 || x >= size || y >= size) return;
    const i = (y * size + x) * 4;
    buf[i] = b;
    buf[i + 1] = g;
    buf[i + 2] = r;
    buf[i + 3] = a;
  };

  for (let y = 1; y < 15; y++) {
    for (let x = 1; x < 15; x++) {
      const isBorder = x === 1 || x === 14 || y === 1 || y === 14;
      if (isBorder) {
        setPx(x, y, 56, 189, 248, 255); // #38bdf8 sky border
      } else {
        setPx(x, y, 9, 13, 20, 255); // #090d14 midnight slate fill
      }
    }
  }
  for (let x = 4; x <= 11; x++) {
    setPx(x, 4, 125, 211, 252, 255);
    setPx(x, 5, 125, 211, 252, 255);
  }
  for (let y = 6; y <= 11; y++) {
    setPx(7, y, 125, 211, 252, 255);
    setPx(8, y, 125, 211, 252, 255);
  }

  return nativeImage.createFromBitmap(buf, { width: size, height: size });
}

function updateTrayMenu() {
  if (!tray) return;
  const menu = Menu.buildFromTemplate([
    { label: "Trident's External MDT", enabled: false },
    { type: 'separator' },
    {
      label: isOpen ? 'Hide to Side Tab (ALT+M)' : 'Open MDT (ALT+M)',
      click: () => toggleOpenState(),
    },
    {
      label: 'Click-Through Passthrough (ALT+L)',
      type: 'checkbox',
      checked: passthroughEnabled,
      enabled: isOpen,
      click: () => togglePassthroughState(),
    },
    {
      label: 'Streamer / OpSec Privacy (ALT+P)',
      type: 'checkbox',
      checked: streamerModeEnabled,
      click: () => toggleStreamerState(),
    },
    {
      label: 'Show Side Tab When Hidden',
      type: 'checkbox',
      checked: showSideTabWhenHidden,
      click: () => {
        showSideTabWhenHidden = !showSideTabWhenHidden;
        syncWindowState();
      },
    },
    { type: 'separator' },
    {
      label: 'Open Saved Data Folder',
      click: () => {
        shell.openPath(app.getPath('userData'));
      },
    },
    {
      label: "Exit Trident's External MDT",
      click: () => {
        flushStorageToDisk();
        app.quit();
      },
    },
  ]);
  tray.setContextMenu(menu);
}

function toggleOpenState() {
  if (!mainWindow || mainWindow.isDestroyed()) return;
  isOpen = !isOpen;
  if (isOpen && passthroughEnabled) {
    passthroughEnabled = false;
    mainWindow.webContents.send('overlay:toggle-passthrough', { passthrough: false });
  }
  syncWindowState();
  mainWindow.webContents.send('overlay:toggle-mdt', { visible: isOpen });
}

function togglePassthroughState() {
  if (!mainWindow || mainWindow.isDestroyed() || !isOpen) return;
  passthroughEnabled = !passthroughEnabled;
  syncWindowState();
  mainWindow.webContents.send('overlay:toggle-passthrough', { passthrough: passthroughEnabled });
}

function toggleStreamerState() {
  if (!mainWindow || mainWindow.isDestroyed()) return;
  streamerModeEnabled = !streamerModeEnabled;
  storageData['tactical_mdt_streamer_mode_v1'] = JSON.stringify(streamerModeEnabled);
  scheduleStorageFlush();
  updateTrayMenu();
  mainWindow.webContents.send('overlay:toggle-streamer', { streamerMode: streamerModeEnabled });
}

function computeMiddleRightBounds(open) {
  const display = screen.getPrimaryDisplay();
  const { x: waX, y: waY, width: waW, height: waH } = display.workArea;

  if (!open) {
    const w = 138;
    const h = 38;
    return {
      width: w,
      height: h,
      x: Math.round(waX + waW - w - 8),
      y: Math.round(waY + (waH - h) / 2),
    };
  }

  const w = Math.min(880, Math.max(720, Math.round(waW * 0.48)));
  const h = Math.min(680, waH - 36);
  return {
    width: w,
    height: h,
    x: Math.round(waX + waW - w - 12),
    y: Math.round(waY + (waH - h) / 2),
  };
}

function syncWindowState() {
  if (!mainWindow || mainWindow.isDestroyed()) return;

  const bounds = computeMiddleRightBounds(isOpen);
  mainWindow.setBounds(bounds, false);

  if (!isOpen) {
    mainWindow.setIgnoreMouseEvents(true);
    mainWindow.setFocusable(false);
    if (!showSideTabWhenHidden) {
      mainWindow.hide();
    } else {
      if (!mainWindow.isVisible()) {
        mainWindow.showInactive();
      }
      mainWindow.blur();
    }
  } else if (passthroughEnabled) {
    if (!mainWindow.isVisible()) {
      mainWindow.showInactive();
    }
    mainWindow.setIgnoreMouseEvents(true);
    mainWindow.setFocusable(false);
    mainWindow.blur();
  } else {
    if (!mainWindow.isVisible()) {
      mainWindow.show();
    }
    mainWindow.setIgnoreMouseEvents(false);
    mainWindow.setFocusable(true);
    mainWindow.focus();
  }

  mainWindow.setAlwaysOnTop(true, 'screen-saver');
  updateTrayMenu();
}

function createOverlayWindow() {
  const bounds = computeMiddleRightBounds(isOpen);
  appIcon = createTridentIcon();

  mainWindow = new BrowserWindow({
    title: "Trident's External MDT",
    icon: appIcon,
    width: bounds.width,
    height: bounds.height,
    x: bounds.x,
    y: bounds.y,
    frame: false,
    transparent: true,
    backgroundColor: '#00000000',
    hasShadow: false,
    resizable: false,
    minimizable: false,
    maximizable: false,
    fullscreenable: false,
    focusable: false,
    alwaysOnTop: true,
    skipTaskbar: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  // Allow Firebase Auth / Google Sign-In popups cleanly while keeping external links safe
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (
      url.startsWith('https://accounts.google.com') ||
      url.includes('firebaseapp.com') ||
      url.includes('web.app')
    ) {
      return {
        action: 'allow',
        overrideBrowserWindowOptions: {
          width: 520,
          height: 640,
          alwaysOnTop: true,
          autoHideMenuBar: true,
          webPreferences: {
            contextIsolation: true,
            nodeIntegration: false,
          },
        },
      };
    }
    shell.openExternal(url);
    return { action: 'deny' };
  });

  mainWindow.setIgnoreMouseEvents(true);
  mainWindow.setAlwaysOnTop(true, 'screen-saver');
  mainWindow.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true });

  const customUrl = process.env.MDT_URL;
  mainWindow.loadURL(customUrl || localAppUrl);

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

function createTray() {
  tray = new Tray(appIcon || createTridentIcon());
  tray.setToolTip("Trident's External MDT — Click to Open/Hide, Right-Click for Menu");
  updateTrayMenu();
  tray.on('click', () => {
    toggleOpenState();
  });
}

function registerHotkeys() {
  globalShortcut.register('Alt+M', () => toggleOpenState());
  globalShortcut.register('Alt+L', () => togglePassthroughState());
  globalShortcut.register('Alt+P', () => toggleStreamerState());
}

// IPC: Persistent Storage
ipcMain.on('mdt-storage:load', (event) => {
  event.returnValue = storageData;
});

ipcMain.on('mdt-storage:set', (_event, key, value) => {
  if (typeof key === 'string') {
    storageData[key] = String(value);
    scheduleStorageFlush();
  }
});

ipcMain.on('mdt-storage:remove', (_event, key) => {
  if (typeof key === 'string') {
    delete storageData[key];
    scheduleStorageFlush();
  }
});

ipcMain.on('mdt-storage:clear', () => {
  storageData = {};
  scheduleStorageFlush();
});

// IPC: Overlay Controls
ipcMain.on('overlay:set-visible', (_event, visible) => {
  if (!mainWindow || mainWindow.isDestroyed()) return;
  isOpen = Boolean(visible);
  syncWindowState();
});

ipcMain.on('overlay:set-passthrough', (_event, enabled) => {
  passthroughEnabled = Boolean(enabled);
  syncWindowState();
});

ipcMain.on('overlay:set-streamer', (_event, enabled) => {
  streamerModeEnabled = Boolean(enabled);
  updateTrayMenu();
});

ipcMain.on('overlay:quit', () => {
  flushStorageToDisk();
  app.quit();
});

app.whenReady().then(async () => {
  loadPersistentStorage();
  await startLocalAppServer();
  createOverlayWindow();
  createTray();
  registerHotkeys();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createOverlayWindow();
    }
  });
});

app.on('before-quit', () => {
  flushStorageToDisk();
});

app.on('will-quit', () => {
  flushStorageToDisk();
  globalShortcut.unregisterAll();
  if (localServer) {
    try {
      localServer.close();
    } catch {}
    localServer = null;
  }
  if (tray) {
    tray.destroy();
    tray = null;
  }
});

app.on('window-all-closed', () => {
  flushStorageToDisk();
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
