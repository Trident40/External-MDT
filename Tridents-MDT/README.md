# Trident's External MDT (Windows Desktop Overlay)

Full-parity Windows desktop overlay running the **exact same React + Tailwind application** as the web preview, docked to the **middle-right** of the screen for FiveM (Windowed Borderless).

## 100% Persistent Across Launches & Portable .EXE Runs
Every edit you make — Officer Callsign, Detective Red-String boards, Hotzones pins & patrol zones, Warrant Requests, Incident Reports, FTO Cadet DORs, Radio Callouts, Penal Tally, custom 10-Codes, SOP checkboxes, opacity, and Streamer Privacy — is saved atomically to:
`%APPDATA%\TridentsExternalMDT\mdt-storage.json`

Nothing is lost between sessions, reboots, or portable `.exe` updates. You can open this folder anytime from the Windows System Tray menu (**Open Saved Data Folder**).

## Easiest Way to Share With Your Officers (Single .EXE — Zero Setup!)
1. Extract this ZIP folder on **your** Windows PC (requires Node.js LTS once).
2. Double-click **`BUILD_PORTABLE_EXE.bat`**.
3. Wait ~1 minute — the `release\` folder will open automatically containing **`Tridents-External-MDT.exe`**.
4. Share **`Tridents-External-MDT.exe`** in Discord. Officers just double-click the `.exe` and play!

## Quick Launch Without Building an .EXE
- Double-click **`START_MDT.bat`** to install Electron on first run and launch cleanly.

## Global Hotkeys (Work Even While FiveM Has Focus)
- **ALT + M**: Toggle between the compact click-through middle-right tab (`MDT · ALT+M`) and the opened MDT.
- **ALT + L**: Toggle Click-Through Passthrough Mode so FiveM keeps 100% of keyboard, radio PTT, and mouse input.
- **ALT + P**: Toggle Streamer / OpSec Privacy Mode (masks Detective Boards, Warrants, Room Codes, and Webhook URLs).
- **Alt + 1..9 / Alt + 0**: Jump directly to any MDT tab when focused.
