@echo off
setlocal
title English Hujur Academy - Setup and Run
cd /d "%~dp0"

echo ==============================================
echo  English Hujur Academy - One-click setup
echo ==============================================

where node >nul 2>nul
if errorlevel 1 (
  echo [ERROR] Node.js is not installed.
  echo         Install the LTS version from https://nodejs.org then run this file again.
  pause
  exit /b 1
)

if not exist ".env" (
  copy /Y ".env.example" ".env" >nul
  echo [OK] .env created from .env.example
)

if not exist "node_modules" (
  echo [STEP] Installing packages with npm install - this can take a few minutes...
  call npm install
  if errorlevel 1 goto :fail
)

echo [STEP] Generating Prisma client...
call npx prisma generate
if errorlevel 1 goto :fail

echo [STEP] Creating or updating the SQLite database...
call npx prisma db push
if errorlevel 1 goto :fail

echo [STEP] Seeding courses, PDFs, FAQs and demo accounts...
call npm run db:seed
if errorlevel 1 goto :fail

echo.
echo [DONE] Website: http://localhost:3000
echo        Demo student : student@englishhujur.demo / 12345678
echo        Admin        : admin@englishhujur.com / ChangeMe123!
echo        Press Ctrl+C in this window to stop the server.
echo.
start "" powershell -NoProfile -WindowStyle Hidden -Command "Start-Sleep -Seconds 8; Start-Process 'http://localhost:3000'"
call npm run dev
goto :eof

:fail
echo.
echo [ERROR] Setup stopped. Read the message above, fix it, then run start.bat again.
pause
exit /b 1
