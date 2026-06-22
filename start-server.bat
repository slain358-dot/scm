@echo off
setlocal
chcp 65001 >nul
cd /d "%~dp0"
echo Starting SCM server...
echo Open: http://127.0.0.1:8080
echo.
where node >nul 2>nul
if errorlevel 1 (
  echo ERROR: Node.js is not installed or is not available in PATH.
  echo Install Node.js or restart the terminal after installation.
  echo.
  pause
  exit /b 1
)
echo If you see EADDRINUSE, port 8080 is already used by another server.
echo Press Ctrl+C to stop.
echo.
node server.js
set EXIT_CODE=%ERRORLEVEL%
echo.
if not "%EXIT_CODE%"=="0" (
  echo Server stopped with error code %EXIT_CODE%.
  echo If the message above says EADDRINUSE, close the old Node.js process and start again.
) else (
  echo Server stopped.
)
echo.
pause
endlocal
