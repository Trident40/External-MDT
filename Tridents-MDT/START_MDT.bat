@echo off
title Trident's External MDT Launcher
cd /d "%~dp0"
set "PATH=%ProgramFiles%\nodejs;%LOCALAPPDATA%\Programs\nodejs;%PATH%"

if not exist "%~dp0package.json" goto :NOT_EXTRACTED
where node >nul 2>&1
if errorlevel 1 goto :NO_NODE

if exist "%~dp0node_modules\electron\dist\electron.exe" goto :LAUNCH

echo ============================================================
echo   Trident's External MDT - First-Time Setup
echo ============================================================
echo   Installing desktop overlay runtime - only happens once...
echo.
call npm install
if errorlevel 1 goto :INSTALL_FAILED

:LAUNCH
if not exist "%~dp0node_modules\electron\dist\electron.exe" goto :LAUNCH_NPX
start "" "%~dp0node_modules\electron\dist\electron.exe" "%~dp0."
exit /b 0

:LAUNCH_NPX
start "" cmd /c "npx electron ."
exit /b 0

:NOT_EXTRACTED
echo ============================================================
echo   Please EXTRACT the ZIP folder first!
echo ============================================================
echo   Right-click the downloaded .zip file, choose "Extract All",
echo   then double-click START_MDT.bat inside the extracted folder.
echo.
pause
exit /b 1

:NO_NODE
echo ============================================================
echo   Trident's External MDT - Node.js Required
echo ============================================================
echo.
echo   Node.js was not detected on this PC.
echo   Ask Command for Tridents-External-MDT.exe, OR install Node.js
echo   LTS from https://nodejs.org/ and run START_MDT.bat again.
echo.
set /p OPENNODE=Open nodejs.org in your browser now? Y or N: 
if /i "%OPENNODE%"=="Y" start "" "https://nodejs.org/"
pause
exit /b 1

:INSTALL_FAILED
echo.
echo   [ERROR] npm install failed. Check your internet connection
echo   and make sure the ZIP was fully extracted to a normal folder.
echo.
pause
exit /b 1
