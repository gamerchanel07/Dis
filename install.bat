@echo off
REM 📦 Installation script สำหรับ Windows

echo 🚀 กำลังติดตั้ง Discord Bot...

REM ตรวจสอบ Node.js
where node >nul 2>nul
if %errorlevel% neq 0 (
  echo ❌ Node.js ไม่พบ กรุณาติดตั้ง Node.js เวอร์ชัน 18.0.0 ขึ้นไป
  pause
  exit /b 1
)

echo ✅ Node.js พบแล้ว

REM ติดตั้ง Dependencies
echo 📥 ติดตั้ง Dependencies...
call npm install

REM สร้างไฟล์ .env
if not exist .env (
  echo 📝 สร้างไฟล์ .env...
  copy .env.example .env
  echo ⚠️  กรุณาตั้งค่า .env ด้วยข้อมูลของคุณ
) else (
  echo ✅ ไฟล์ .env มีอยู่แล้ว
)

echo.
echo ✅ ติดตั้งเสร็จแล้ว!
echo.
echo 📋 ขั้นตอนถัดไป:
echo 1. แก้ไขไฟล์ .env ด้วย Token และ IDs
echo 2. รันคำสั่ง: node src/deploy.js
echo 3. เรียกใช้บอท: npm start
echo.
pause
