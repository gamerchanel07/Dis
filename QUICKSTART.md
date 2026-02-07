# 📁 คู่มือสั้นๆ - Discord Bot

## ✅ ติดตั้งเสร็จแล้ว!

### 📦 คำสั่งที่รวมอยู่:

#### 🛠️ Utility Commands
- `/ping` - ตรวจสอบ Latency
- `/help` - ดูคำสั่งทั้งหมด  
- `/profile [user]` - ดูโปรไฟล์

#### 🎮 Fun Commands
- `/dice [sides]` - หมุนลูกเต๋า
- `/guess` - เดาตัวเลข

#### 🛡️ Moderation Commands (ต้องมีสิทธิ์)
- `/ban <user> [reason]` - แบนสมาชิก
- `/kick <user> [reason]` - ไล่ออกสมาชิก
- `/purge <amount>` - ลบข้อความ

#### 💰 Economy Commands
- `/balance [user]` - ตรวจสอบจำนวนเหรียญ
- `/daily` - รับโบนัสรายวัน (500 เหรียญ)
- `/transfer <user> <amount>` - ส่งเหรียญให้ผู้อื่น

---

## 🚀 ขั้นตอนเร็ว

1. **คัดลอก Token** จาก Discord Developer Portal
2. **สร้างไฟล์ .env**:
   ```
   TOKEN=your_token
   CLIENT_ID=your_client_id
   GUILD_ID=your_guild_id
   ```
3. **ติดตั้ง packages**:
   ```bash
   npm install
   ```
4. **ปรับใช้คำสั่ง**:
   ```bash
   node src/deploy.js
   ```
5. **เรียกใช้บอท**:
   ```bash
   npm start
   ```

---

## 📚 เพิ่มคำสั่งใหม่

สร้างไฟล์ `src/commands/[category]/[name].js`:

```javascript
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('mycommand')
    .setDescription('คำอธิบาย'),
  
  async execute(interaction) {
    await interaction.reply('สวัสดี!');
  }
};
```

---

## 🔧 โครงสร้าง

```
src/
├── commands/     → คำสั่ง
├── events/       → เหตุการณ์
├── models/       → Database Models
├── utils/        → ฟังก์ชันช่วย
├── config.js     → ตั้งค่า
└── index.js      → จุดเริ่มต้น
```

---

## 💡 Tips

- ใช้ `DEBUG=true npm start` สำหรับการแก้ไขจุดบกพร่อง
- สำหรับการพัฒนา ใช้ `npm run dev` (auto-restart)
- ตรวจสอบให้แน่ใจว่าบอทมีสิทธิ์ที่เหมาะสม

---

สำเร็จ! 🎉
