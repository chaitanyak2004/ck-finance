@echo off
echo =============================================
echo   CK Finance - Setup & Launch
echo =============================================
echo.

REM Check if Node.js is installed
where node >nul 2>&1
IF %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js is NOT installed on this machine.
    echo.
    echo Please install Node.js from: https://nodejs.org/
    echo Choose the LTS version (e.g. 20.x)
    echo.
    echo After installation, run this script again.
    pause
    start https://nodejs.org/
    exit /b 1
)

echo [OK] Node.js found:
node --version
echo.

REM Install dependencies
echo Installing backend dependencies...
cd backend
call npm install
cd ..
echo.

echo [OK] Dependencies installed!
echo.
echo Starting CK Finance server...
echo.
echo  URL: http://localhost:3000
echo  Admin login:    username=admin   password=admin123
echo  Customer login: username=customer1  password=cust123
echo.
echo Press Ctrl+C to stop the server.
echo.

cd backend
node server.js
