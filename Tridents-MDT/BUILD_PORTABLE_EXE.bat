@echo off
title Build Trident's External MDT EXE
cd /d "%~dp0"
set "PATH=%ProgramFiles%\nodejs;%LOCALAPPDATA%\Programs\nodejs;%PATH%"
set "CSC_IDENTITY_AUTO_DISCOVERY=false"

echo ============================================================
echo   Building Standalone Tridents-External-MDT.exe
echo ============================================================
echo.

if not exist "%~dp0package.json" goto :NOT_EXTRACTED
where node >nul 2>&1
if errorlevel 1 goto :NO_NODE

if exist "%~dp0node_modules\electron-builder" goto :BUILD_EXE
echo   [1/2] Installing build tools - first time only...
call npm install
if errorlevel 1 goto :INSTALL_FAILED

:BUILD_EXE
echo   [2/2] Packaging standalone Tridents-External-MDT.exe...
call npm run dist:portable
if errorlevel 1 goto :BUILD_FAILED

echo.
echo ============================================================
echo   DONE! Share release\Tridents-External-MDT.exe in Discord.
echo   Officers can double-click the .exe with ZERO setup!
echo ============================================================
if exist "%~dp0release" explorer "%~dp0release"
pause
exit /b 0

:NOT_EXTRACTED
echo   [ERROR] Please EXTRACT the ZIP folder first before running.
echo.
pause
exit /b 1

:NO_NODE
echo   [ERROR] Node.js LTS is required on YOUR PC to build the .exe.
echo   Install from https://nodejs.org/ then double-click this again.
echo   Once built, your officers will NOT need Node.js at all!
echo.
set /p OPENNODE=Open nodejs.org in your browser now? Y or N: 
if /i "%OPENNODE%"=="Y" start "" "https://nodejs.org/"
pause
exit /b 1

:INSTALL_FAILED
echo.
echo   [ERROR] npm install failed. See error message above.
echo.
pause
exit /b 1

:BUILD_FAILED
echo.
echo   [ERROR] Portable .exe build failed. See error message above.
echo.
pause
exit /b 1
