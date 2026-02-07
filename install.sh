#!/bin/bash
# 📦 Installation script สำหรับ Linux/Mac

echo "🚀 กำลังติดตั้ง Discord Bot..."

# ตรวจสอบ Node.js
if ! command -v node &> /dev/null
then
  echo "❌ Node.js ไม่พบ กรุณาติดตั้ง Node.js เวอร์ชัน 18.0.0 ขึ้นไป"
  exit 1
fi

echo "✅ Node.js เวอร์ชัน $(node -v)"

# ติดตั้ง Dependencies
echo "📥 ติดตั้ง Dependencies..."
npm install

# สร้างไฟล์ .env
if [ ! -f .env ]; then
  echo "📝 สร้างไฟล์ .env..."
  cp .env.example .env
  echo "⚠️  กรุณาตั้งค่า .env ด้วยข้อมูลของคุณ"
else
  echo "✅ ไฟล์ .env มีอยู่แล้ว"
fi

echo ""
echo "✅ ติดตั้งเสร็จแล้ว!"
echo ""
echo "📋 ขั้นตอนถัดไป:"
echo "1. แก้ไขไฟล์ .env ด้วย Token และ IDs"
echo "2. รันคำสั่ง: node src/deploy.js"
echo "3. เรียกใช้บอท: npm start"
echo ""
