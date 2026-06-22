@echo off
setlocal
chcp 65001 >nul
cd /d "%~dp0"
echo Running SCM smoke test...
node scripts\smoke-test.js
if errorlevel 1 (
  echo.
  echo Smoke test failed.
  exit /b 1
)
echo.
echo Smoke test passed.
