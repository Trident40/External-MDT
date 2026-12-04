const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronOverlay', {
  isElectron: true,
  onToggleMdt: (callback) => {
    const handler = (_event, data) => callback(data);
    ipcRenderer.on('overlay:toggle-mdt', handler);
    return () => ipcRenderer.removeListener('overlay:toggle-mdt', handler);
  },
  onTogglePassthrough: (callback) => {
    const handler = (_event, data) => callback(data);
    ipcRenderer.on('overlay:toggle-passthrough', handler);
    return () => ipcRenderer.removeListener('overlay:toggle-passthrough', handler);
  },
  onToggleStreamer: (callback) => {
    const handler = (_event, data) => callback(data);
    ipcRenderer.on('overlay:toggle-streamer', handler);
    return () => ipcRenderer.removeListener('overlay:toggle-streamer', handler);
  },
  setVisible: (visible) => {
    ipcRenderer.send('overlay:set-visible', Boolean(visible));
  },
  setPassthrough: (enabled) => {
    ipcRenderer.send('overlay:set-passthrough', Boolean(enabled));
  },
  setStreamerMode: (enabled) => {
    ipcRenderer.send('overlay:set-streamer', Boolean(enabled));
  },
  closeApp: () => {
    ipcRenderer.send('overlay:quit');
  },
  storage: {
    getAll: () => ipcRenderer.sendSync('mdt-storage:load') || {},
    setItem: (key, value) => ipcRenderer.send('mdt-storage:set', String(key), String(value)),
    removeItem: (key) => ipcRenderer.send('mdt-storage:remove', String(key)),
    clear: () => ipcRenderer.send('mdt-storage:clear'),
  },
});
