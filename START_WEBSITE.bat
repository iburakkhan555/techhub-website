@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed or is not available in PATH.
  echo Install the Node.js LTS version, restart VS Code, and try again.
  pause
  exit /b 1
)
echo Starting the TechHub website and back end...
start "TechHub Server" cmd /k "cd /d ""%~dp0"" && node server.js"
timeout /t 2 /nobreak >nul
start "" "http://localhost:3000"
exit /b 0
