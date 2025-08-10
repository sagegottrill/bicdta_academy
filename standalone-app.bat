@echo off
echo Building BICTDA Academy LMS Standalone App...
echo.

REM Build the project
echo Building web app...
npm run build

REM Check if Chrome is installed
where chrome >nul 2>nul
if %errorlevel% neq 0 (
    echo Chrome not found. Please install Google Chrome first.
    pause
    exit /b 1
)

REM Open Chrome in app mode pointing to the built files
echo Launching standalone app...
chrome --app=file:///%CD%/dist/index.html --disable-web-security --user-data-dir="%TEMP%\chrome-app-data"

echo.
echo Standalone app launched! Close this window when done.
pause 