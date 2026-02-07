#!/usr/bin/env node

/**
 * 📖 Discord Bot Documentation Index
 * 
 * ไฟล์นี้ให้ข้อมูลทั้งหมดเกี่ยวกับเอกสารของโปรเจ็กต์
 */

const docs = {
  "🚀 เริ่มต้น": {
    "QUICKSTART.md": "เริ่มต้นอย่างรวดเร็ว (5 นาที)",
    "INSTALLATION.md": "คู่มือติดตั้งแบบละเอียด",
    "README.md": "ภาพรวมโปรเจ็กต์"
  },
  
  "🏗️ พัฒนา": {
    "ARCHITECTURE.md": "สถาปัตยกรรมโปรเจ็กต์",
    "CONTRIBUTING.md": "วิธีสร้างคำสั่ง/เหตุการณ์",
    "DATABASE_EXAMPLES.md": "ตัวอย่าง Database",
    "EXAMPLES.md": "ตัวอย่างโค้ด"
  },
  
  "📚 อ้างอิง": {
    "FAQ.md": "คำถามบ่อย ♻️",
    "CHECKLIST.md": "รายการตรวจสอบ",
    "CHANGELOG.md": "บันทึกการเปลี่ยนแปลง"
  },
  
  "📋 ข้อมูล": {
    "PROJECT_SUMMARY.md": "สรุปโปรเจ็กต์",
    "COMPLETION.md": "สรุปการสร้าง",
    "LICENSE": "สัญญา MIT"
  }
};

console.log("\n╔════════════════════════════════════════════════════════╗");
console.log("║  📚 Discord Bot - Documentation Index              ║");
console.log("╚════════════════════════════════════════════════════════╝\n");

Object.entries(docs).forEach(([category, files]) => {
  console.log(`\n${category}`);
  console.log("─".repeat(50));
  Object.entries(files).forEach(([file, description]) => {
    console.log(`  📄 ${file.padEnd(25)} - ${description}`);
  });
});

console.log("\n╔════════════════════════════════════════════════════════╗");
console.log("║  💡 แนะนำสำหรับผู้ใช้ใหม่:                          ║");
console.log("║  1. อ่าน QUICKSTART.md                               ║");
console.log("║  2. ติดตั้งตามขั้นตอน INSTALLATION.md             ║");
console.log("║  3. ลองใช้คำสั่งทั้งหมด                             ║");
console.log("║  4. สร้างคำสั่งเอง ตามขั้นตอน CONTRIBUTING.md     ║");
console.log("╚════════════════════════════════════════════════════════╝\n");

console.log("Commands to run:");
console.log("  npm install          - Install dependencies");
console.log("  npm start            - Start the bot");
console.log("  npm run dev          - Development mode");
console.log("  node src/deploy.js   - Deploy slash commands\n");
