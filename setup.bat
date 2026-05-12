@echo off
REM EduCore Setup Script for Windows
REM This script installs npm dependencies and starts the development server

ECHO.
ECHO ============================================
ECHO EduCore - Automated Setup
ECHO ============================================
ECHO.

REM Check if Node.js is installed
node --version >nul 2>&1
IF %ERRORLEVEL% NEQ 0 (
    ECHO ERROR: Node.js is not installed or not in PATH
    ECHO.
    ECHO Please install Node.js from: https://nodejs.org/
    ECHO.
    ECHO After installation:
    ECHO 1. Restart your terminal/command prompt
    ECHO 2. Run this script again
    ECHO.
    PAUSE
    EXIT /B 1
)

REM Display Node and npm versions
ECHO [OK] Node.js is installed:
node --version
ECHO.
ECHO [OK] npm is installed:
npm --version
ECHO.

REM Install dependencies
ECHO Installing npm packages...
ECHO.
call npm install

IF %ERRORLEVEL% NEQ 0 (
    ECHO ERROR: npm install failed
    PAUSE
    EXIT /B 1
)

ECHO.
ECHO ============================================
ECHO Setup Complete!
ECHO ============================================
ECHO.
ECHO Available commands:
ECHO   npm start    - Start on http://localhost:8080
ECHO   npm run serve - Start with live reload
ECHO   npm run dev   - Start on http://localhost:3000
ECHO.
ECHO To start the server, run:
ECHO   npm start
ECHO.
PAUSE
