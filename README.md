<div align="center">

# Trident's External MDT

### Tactical FiveM Law Enforcement Overlay, Detective Case Board & Field CAD

[![FiveM Anti-Cheat Safe](https://img.shields.io/badge/FiveM-100%25%20External%20%26%20Safe-0ea5e9?style=for-the-badge&logo=shield&logoColor=white)](#-why-tridents-external-mdt)
[![Windows Portable EXE](https://img.shields.io/badge/Windows-Portable%20Desktop%20Overlay-10b981?style=for-the-badge&logo=windows&logoColor=white)](#-windows-desktop-overlay-full-parity-export)
[![Streamer Safe](https://img.shields.io/badge/OpSec-Streamer%20Privacy%20(ALT%2BP)-a855f7?style=for-the-badge&logo=twitch&logoColor=white)](#11-streamer--opsec-privacy-mode-altp)
[![100% Persistent](https://img.shields.io/badge/Storage-100%25%20Persistent%20Across%20Shifts-f59e0b?style=for-the-badge)](#-full-persistence--zero-pii-privacy)

**A sleek, unobtrusive, always-on-top external Mobile Data Terminal built for FiveM Patrol Officers, Detectives, FTOs, and Command Staff. Modified Heavily for TideRP Officers from the original verison.**  
Zero game injection. Zero personal info exposed. 100% feature parity between Web & Standalone Windows Desktop App.

<br />

<img src="https://github.com/Trident40/External-MDT/blob/main/Tridents-MDT/docs/screenshots/09-hotzones.png" alt="Trident's External MDT — Hotzones Tactical San Andreas Heat Map" width="860" />

</div>

---

## Why Trident's External MDT?

Most FiveM MDTs force you to alt-tab out of a pursuit, fumble through clunky spreadsheets, or risk leaking sensitive case files on stream. **Trident's External MDT** runs as a compact, semi-transparent, **Middle-Right screen overlay** that stays completely out of your crosshair, minimap, and chat — and disappears in a single keypress.

- **100% External & Anti-Cheat Safe** — Zero DLL injection, zero memory reading, zero game-file modifications. Runs safely over Borderless Windowed FiveM.
- **Instant Global Hotkeys** — Toggle the overlay (`ALT+M`), lock click-through mode (`ALT+L`), activate Streamer OpSec shield (`ALT+P`), or jump straight to any tab (`ALT+1` through `ALT+0`).
- **100% Persistent Across Shifts** — Every detective case, red-string link, custom hotzone, active arrest tally, SOP checklist, warrant draft, incident report, FTO evaluation, radio callout, and officer callsign saves automatically — both in your browser and atomically to `%APPDATA%\TridentsExternalMDT\mdt-storage.json` in the Windows Desktop App.
- **Zero-PII Privacy Architecture** — Account emails and personal identifiers are **never displayed or synced** anywhere in the interface. Only your **Callsign**, **Officer Name**, and **Department** appear on screen or in department sync.
- **Full-Parity Windows Desktop App** — Click **`Desktop .ZIP`** in the top bar at any time to export a ready-to-run standalone Electron overlay (or build a single portable `.EXE`) containing the exact same full-featured React interface — no missing tabs, no stripped-down fallback.

---

## Complete Feature Showcase

Every tab is organized into three clean tactical rail sections — **Patrol**, **Reports**, and **Intelligence** — with collapsible Compact Rail mode and live counters in the sidebar.

---

### 1. 10-Codes — Instant Radio Code Lookup

Never freeze on radio mid-pursuit. Search over 50 essential law enforcement 10-codes by number or keyword, filter by **Status**, **Urgency**, **Traffic**, or **Medical**, and copy clean code strings in one click.

<p align="center">
  <img src="https://github.com/Trident40/External-MDT/blob/main/Tridents-MDT/docs/screenshots/01-ten-codes.png" alt="10-Codes Quick Search and Categorized Police Codes" width="840" />
</p>

- Instant search by code (`10-80`, `10-32`) or plain English (`pursuit`, `shots fired`, `backup`)
- Color-coded priority badges so Code 3 emergencies stand out immediately
- One-click copy for rapid CAD / Discord callouts

---

### 2. Radio Comms — Official NATO Phonetics & Live Callout Builder

Sound like a seasoned patrol unit on every traffic stop, felony stop, and pursuit. Type any **License Plate**, **Suspect Name**, or **Callsign** into the Live Callout Builder to hear/read it spelled out instantly using the **Official NATO Phonetic Alphabet (Alpha–Zulu)**.

<p align="center">
  <img src="https://github.com/Trident40/External-MDT/blob/main/Tridents-MDT/docs/screenshots/02-radio-comms.png" alt="Radio Comms with Live NATO Phonetic Callout Builder and Scripts" width="840" />
</p>

- **Live Plate & Name Speller** — Enter `42KRP8` and immediately read `4 · 2 · Kilo · Romeo · Papa · 8`
- **Full Official NATO A–Z Reference** — Expandable quick-glance grid from **Alpha** through **Zulu**
- **Auto-Injected Patrol Radio Scripts** — Pre-written Traffic Stop, Pursuit Initiation, Felony Stop, Backup Request, and Scene Clear templates automatically populated with your active **Callsign** and **Department**

---

### 3. Penal Codes — 70 Offences & Live Arrest Tally Calculator

Calculate complex multi-charge arrests in seconds without touching a calculator. Browse 70 structured Felonies (`F-001+`), Misdemeanors (`M-001+`), and Infractions (`I-001+`), stack multipliers (`x1`, `x2`, `x3`), and copy a complete booking summary straight into your CAD or Warrant Request.

<p align="center">
  <img src="Tridents-MDT/docs/screenshots/03-penal-codes.png" alt="Penal Codes Browser with Live Arrest Charge Tally Bar" width="840" />
</p>

- Filter by **Felonies**, **Misdemeanors**, **Infractions**, or legal category + sort by Code, Fine, or Jail Time
- **Live Arrest Tally Dock** — Real-time running total of **Total Fine ($)** and **Total Jail Time (mins)** with instant sidebar badge count
- **Bulk Paste / Custom Legislation Import** — Drop in your server's exact penal code list anytime
- **One-Click Warrant Handoff** — Push your tallied charges directly into the **Warrant Request** tab

---

### 4. SOPs — Interactive Field Procedure Checklists

Keep high-stress scenes disciplined and courthouse-proof. Step through interactive, checkable **Standard Operating Procedures** for Traffic Stops, High-Risk Felony Stops, Pursuits, Search & Seizure, Use of Force, and Arrest Processing.

<p align="center">
  <img src="Tridents-MDT/docs/screenshots/04-sops.png" alt="Interactive Standard Operating Procedure Checklists" width="840" />
</p>

- Live progress tracking (`3/7 complete`) per scene procedure
- Persistent checklist states survive tab switches and overlay restarts
- One-click reset between calls

---

### 5. Miranda Rights — High-Visibility Custodial Advisement HUD

Designed for crisp, zero-stumble reading over voice comms. Read each numbered clause clearly, click **`Mark Miranda as Read`**, and automatically log an exact timestamp (`Logged at HH:MM:SS`) with a live green **`Read`** badge in your sidebar so you can prove compliance in your report.

<p align="center">
  <img src="Tridents-MDT/docs/screenshots/05-miranda.png" alt="High-Visibility Miranda Warning HUD with Confirmed Timestamp" width="840" />
</p>

- Large, clean, high-contrast numbered script built for peripheral reading while cuffing a suspect
- **Automatic Timestamp Verification** — Logs the exact time rights were administered
- Built-in **Invocation Rule** reminder for immediate legal compliance

---

### 6. Incident Report — Live LSPD / Department Report Builder

Turn messy notes from a chaotic scene into a spotless, command-ready Incident Report in under 30 seconds. Type on the left while watching your formatted department report assemble live on the right — ready for one-click paste into Discord or in-game CAD.

<p align="center">
  <img src="Tridents-MDT/docs/screenshots/06-incident-report.png" alt="Incident Report Builder with Live Formatted Preview" width="840" />
</p>

- Auto-fills your **Officer Name**, **Callsign**, **Department**, and current date/time
- Structured fields for Incident Type, Location, Suspects/Plates, Narrative, Evidence/Seized Items, and Disposition
- One-click **Copy Report** with clean monospace formatting + persistent draft auto-save

---

### 7. Warrant Request — Auto-Entry Superior Court Warrant Generator

Built for Patrol Officers and Detectives who need a judge-ready Search or Arrest Warrant **fast**. Instead of retyping case numbers, suspect IDs, stash locations, and charges, pull everything automatically with one click from your **Detective Case Board**, **Penal Code Tally**, or **Hotzone Pins**.

<p align="center">
  <img src="Tridents-MDT/docs/screenshots/07-warrant-request.png" alt="Auto-Entry Superior Court Warrant Request Template" width="840" />
</p>

- **1-Click Auto-Entry Bar** — Pull **`Officer & Now`**, **`Penal Tally`**, **`Detective Case`**, or any **`Hotzone Pin`** directly into the affidavit
- **Officer Safety & Risk Factor Toggles** — Flag *Armed & Dangerous*, *Gang Affiliated*, *Flight Risk*, *Fortified Property*, and *SWAT / Metro Recommended*
- **Live Court-Ready Packet** — Formats a complete Superior Court Warrant Request ready for **Discord** or **DOJ Copy**

---

### 8. FTO / Cadet Eval — Daily Observation Report (DOR) Suite

Train the next generation of officers with structured, fair, and effortless evaluations. Score Cadets across core patrol competencies, track practical shift milestones, log strengths and remedial action items, and generate an instant **Daily Observation Report (DOR)** for Field Training Command.

<p align="center">
  <img src="Tridents-MDT/docs/screenshots/08-fto-eval.png" alt="FTO and Cadet Daily Observation Report Evaluation Tool" width="840" />
</p>

- **1–5 Competency Rating Scales** — Radio Discipline, Traffic Stops & Positioning, Officer Safety, Driving & Pursuit, Penal Code / Case Law, and Report Writing
- **Shift Milestone Checklist** — Track completed practical exercises (`4/6 milestones`) with automatic pass/remedial summary
- **Live Formatted DOR Output** — One-click copy for FTO Discord channels or training spreadsheets

---

### 9. Hotzones — Live San Andreas Tactical Crime Heat Map

See where violent crime is surging across Los Santos and Blaine County in real time. Click anywhere on the interactive **GTA V San Andreas CAD Map** to drop color-coded incident markers, automatically detect **Priority Patrol Corridors** when clusters form, and sync pins live across your entire department.

<p align="center">
  <img src="Tridents-MDT/docs/screenshots/09-hotzones.png" alt="Hotzones Interactive GTA V San Andreas Crime Heat Map" width="840" />
</p>

- **Interactive Zoomable & Pannable GTA V Map** with dynamic glowing heat-intensity clusters
- **Automatic Priority Patrol Zone Detection** — Highlights high-density corridors (e.g., *Davis Saturation Corridor*) automatically
- **Optional Department Live Sync (Firebase)** — Share real-time hotzones with fellow on-duty officers using Callsign & Name only (zero emails or personal info ever shown)
- **Cross-Tab Integration** — Pin any Hotzone directly onto your **Detective Board** or pull it into a **Warrant Request**

---

### 10. Detective Board — "Red String" Evidence Web

The crown jewel for Major Crimes, Gang Unit, and CID roleplay. Pin **Suspects**, **Vehicles**, **Stash Locations**, **Evidence Exhibits**, and **Gangs** onto an infinite dark corkboard canvas, connect them with color-coded labeled strings (*Primary Driver*, *DNA / Prints Match*, *Parked Overnight*, *Gang Affiliation*), and export crisp board snapshots straight to Discord.

<p align="center">
  <img src="Tridents-MDT/docs/screenshots/10-detective-board.png" alt="Detective Case Board Red String Evidence Web" width="840" />
</p>

- **Multi-Case Management** — Run multiple active investigations (`Surveillance`, `Active Investigation`, `Warrant Pending`, `Closed`) with full persistence
- **Interactive Drag-and-Drop Canvas** — Freely arrange cards, zoom/pan the board, and draw custom labeled red/amber/cyan/emerald evidence strings
- **Pin Directly from Hotzones** — Convert live street incidents into investigative board cards in one click
- **`Send to Warrant` Integration** — Auto-populate a Superior Court Warrant Request directly from your active case file
- **Discord PNG Snapshot & Case Share Codes (`DET1`)** — Copy a rendered PNG of your board, post directly via Discord Webhook, or share an encrypted case code with partner detectives

---

### 11. Streamer / OpSec Privacy Mode (`ALT+P`)

Built from the ground up for Twitch, Kick, and YouTube FiveM roleplay creators. Press **`ALT+P`** (or click **`Privacy`** in the header) to immediately blur and shield active Detective Case suspects, stash locations, red-string webs, and Discord webhook URLs — preventing stream-sniping and metagaming without closing your MDT.

<p align="center">
  <img src="Tridents-MDT/docs/screenshots/11-streamer-privacy.png" alt="Streamer OpSec Privacy Mode Shielding Detective Evidence Board" width="840" />
</p>

- **Instant Blur & Redaction Shield** over sensitive Detective Board intel and Discord Webhooks
- **Global Hotkey (`ALT+P`)** toggles cleanly even while tabbed into FiveM in Desktop Mode
- Clear **`Stream Safe`** badge indicator in the title bar so you always know when OpSec protection is active

---

## Global Hotkeys

| Hotkey | Action |
| :--- | :--- |
| **`ALT + M`** | Show / Hide the MDT Overlay instantly |
| **`ALT + L`** | Toggle Click-Through Lock (keep MDT visible while clicking in FiveM) |
| **`ALT + P`** | Toggle Streamer / OpSec Privacy Mode |
| **`ALT + 1` – `ALT + 9`, `ALT + 0`** | Jump directly to any of the 10 tactical tabs |

---

## Windows Desktop Overlay (Full-Parity Export)

Want Trident's External MDT running as a true native, frameless, always-on-top Windows overlay over FiveM?

1. Click **`Desktop .ZIP`** in the top-right header bar of the web app.
2. Extract the downloaded ZIP archive on your Windows PC.
3. Run **`LAUNCH-MDT.bat`** to start immediately, or run **`BUILD-PORTABLE-EXE.bat`** to compile a standalone **`TridentsExternalMDT.exe`**.

**Full 1:1 Parity Guarantee:** The exported Windows Desktop App packages the **exact same compiled React + Tailwind production app** served locally over `127.0.0.1:41973` inside Electron — complete with `alwaysOnTop`, global OS hotkeys (`ALT+M`, `ALT+L`, `ALT+P`), adjustable opacity slider, frameless dragging, and atomic disk persistence at `%APPDATA%\TridentsExternalMDT\mdt-storage.json`.

---

## Full Persistence & Zero-PII Privacy

- **Nothing Is Lost Between Shifts:** Officer profile, active tab, compact rail state, opacity, streamer mode, arrest charge tally, custom penal codes, Miranda confirmation timestamp, SOP checklists, incident report drafts, warrant drafts, FTO evaluations, radio callout builder inputs, detective cases (cards, positions, red strings, pan/zoom), and hotzones (pins, filters, map zoom/pan) all persist seamlessly across refreshes and restarts.
- **Strict Identity Boundary:** No personal emails, account IDs, or private credentials are ever rendered in the UI or transmitted in shared department records.

---

## Local Development

```bash
# Install dependencies
npm install

# Run the development server on http://localhost:3000
npm run dev

# Build for production
npm run build
```

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Tailwind CSS v4, Lucide Icons
- **Desktop Overlay:** Electron (Frameless Transparent Window, Global Shortcuts, Click-Through Lock, Atomic `%APPDATA%` Persistence)
- **Live Department Sync:** Firebase Firestore & Auth (Strict Zero-PII Public Callsign Projection)
- **Packaging:** Vite + JSZip One-Click Full-Parity Desktop Bundle Exporter

---

<div align="center">

**Built for disciplined FiveM Law Enforcement Roleplay — Stay 10-8 and Stay Safe.**

</div>
