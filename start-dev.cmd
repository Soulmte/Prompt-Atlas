@echo off
cd /d "%~dp0"
call npm run gen
if errorlevel 1 exit /b %errorlevel%
call npx vitepress dev docs --port 5173 --host 127.0.0.1 > dev.log 2>&1
