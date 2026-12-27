@echo off
chcp 65001 >nul
title English Hujur Academy - Development Server

echo ========================================================
echo   English Hujur Academy - Local Setup & Run Script
echo ========================================================
echo.

where node >nul 2>nul
if %errorlevel% neq 0 (
  echo [ERROR] Node.js পাওয়া যায়নি! অনুগ্রহ করে https://nodejs.org থেকে Node.js LTS (18.18+) ইনস্টল করুন।
  pause
  exit /b 1
)

if not exist ".env" (
  echo [INFO] .env ফাইল পাওয়া যায়নি — .env.example থেকে তৈরি করা হচ্ছে...
  copy ".env.example" ".env" >nul
  echo [INFO] অনুগ্রহ করে পরবর্তীতে .env ফাইলে আপনার JWT_SECRET ও আসল তথ্য আপডেট করুন।
)

if not exist "node_modules" (
  echo [INFO] Dependencies ইনস্টল হচ্ছে (npm install)...
  call npm install
  if %errorlevel% neq 0 (
    echo [ERROR] npm install ব্যর্থ হয়েছে।
    pause
    exit /b 1
  )
)

echo [INFO] Prisma Client তৈরি ও Database সেটআপ হচ্ছে...
call npx prisma generate
call npx prisma db push

echo [INFO] প্রাথমিক ডেটা সিড করা হচ্ছে (npm run db:seed)...
call npm run db:seed

echo.
echo [SUCCESS] ডেভেলপমেন্ট সার্ভার চালু হচ্ছে: http://localhost:3000
echo বন্ধ করতে এই উইন্ডোতে Ctrl+C চাপুন।
echo.
call npm run dev
pause
