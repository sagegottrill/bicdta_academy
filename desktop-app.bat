@echo off
echo Starting BICTDA Academy LMS Desktop App...
echo.

REM Check if Chrome is installed
where chrome >nul 2>nul
if %errorlevel% neq 0 (
    echo Chrome not found. Please install Google Chrome first.
    pause
    exit /b 1
)

REM Start the development server in the background
start /b npm run dev

REM Wait a moment for the server to start
timeout /t 3 /nobreak >nul

REM Open Chrome in app mode
chrome --app=http://localhost:5173 --disable-web-security --user-data-dir="%TEMP%\chrome-app-data"

echo.
echo Desktop app launched! Close this window when done.
pause 