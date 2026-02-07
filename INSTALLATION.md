# 🤖 Discord Bot สมบูรณ์ - คู่มือการติดตั้ง

## ขั้นตอนการติดตั้ง

### 1️⃣ **ติดตั้ง Node.js**
- ดาวน์โหลดจาก https://nodejs.org/ (เวอร์ชัน 18.0.0 ขึ้นไป)

### 2️⃣ **ติดตั้ง MongoDB (ตัวเลือก)**
- ถ้าต้องการใช้งานระบบเศรษฐกิจและระดับ
- ดาวน์โหลดจาก https://www.mongodb.com/try/download/community

### 3️⃣ **สร้างบอท Discord**
- ไปที่ [Discord Developer Portal](https://discord.com/developers/applications)
- คลิก "New Application"
- ตั้งชื่อและยอมรับ
- ไปที่ "Bot" → "Add Bot"
- คัดลอก TOKEN ไว้

### 4️⃣ **กำหนดสิทธิ์บอท**
- ไปที่ "OAuth2" → "URL Generator"
- เลือก Scopes: `bot`
- เลือก Permissions:
  - Read Messages/View Channels
  - Send Messages
  - Embed Links
  - Read Message History
  - Mention @everyone, @here, @all
  - Use Slash Commands
  - Manage Messages
- คัดลอก URL และเปิดในเบราว์เซอร์
- เลือกเซิร์ฟเวอร์ที่ต้องการ

### 5️⃣ **ตั้งค่า .env**

สร้างไฟล์ `.env` ในโฟลเดอร์หลัก:

```env
TOKEN=your_bot_token_here
CLIENT_ID=your_client_id_here
GUILD_ID=your_server_id_here
MONGODB_URI=mongodb://localhost:27017/discord-bot
PREFIX=!
DEBUG=false
```

**คำแนะนำ:**
- `TOKEN`: จากขั้นตอน 3
- `CLIENT_ID`: จากเพจแอปพลิเคชัน
- `GUILD_ID`: ID เซิร์ฟเวอร์ (เปิด Developer Mode → Right Click Server → Copy Server ID)

### 6️⃣ **ติดตั้ง Dependencies**

```bash
npm install
```

### 7️⃣ **ปรับใช้ Slash Commands**

```bash
node src/deploy.js
```

### 8️⃣ **เรียกใช้บอท**

```bash
npm start
```

หรือสำหรับการพัฒนา (Auto-restart):

```bash
npm run dev
```

---

## 📋 คำสั่งที่มีให้

### Utility Commands
- `/ping` - ตรวจสอบ Latency
- `/help` - ดูคำสั่งทั้งหมด
- `/profile [user]` - ดูโปรไฟล์

### Fun Commands
- `/dice [sides]` - หมุนลูกเต๋า
- `/guess` - เดาตัวเลข

---

## 🏗️ โครงสร้างโปรเจ็กต์

```
src/
├── index.js                 # ไฟล์หลักบอท
├── config.js               # การตั้งค่า
├── deploy.js               # ปรับใช้ Slash Commands
├── utils/
│   ├── logger.js           # การบันทึก
│   └── errorHandler.js     # จัดการข้อผิดพลาด
├── commands/
│   ├── utility/            # คำสั่งอรรถประโยชน์
│   │   ├── ping.js
│   │   ├── help.js
│   │   └── profile.js
│   └── fun/                # คำสั่งสนุก
│       ├── dice.js
│       └── guess.js
├── events/
│   ├── ready.js            # บอทพร้อม
│   ├── messageCreate.js    # ข้อความใหม่
│   ├── interactionCreate.js# Interaction
│   └── guildMemberAdd.js   # สมาชิกเข้า
└── models/
    ├── User.js             # Model ผู้ใช้
    ├── Guild.js            # Model เซิร์ฟเวอร์
    └── Economy.js          # Model เศรษฐกิจ
```

---

## 🚀 วิธีเพิ่มคำสั่งใหม่

### 1. สร้างไฟล์คำสั่ง

สร้างไฟล์ `src/commands/[category]/[command-name].js`:

```javascript
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('mycommand')
    .setDescription('คำอธิบายคำสั่ง'),
  
  async execute(interaction) {
    await interaction.reply('ตัวอักษรคำตอบ');
  }
};
```

### 2. ปรับใช้คำสั่ง

```bash
node src/deploy.js
```

### 3. เรียกใช้บอทอีกครั้ง

```bash
npm start
```

---

## 🛠️ Troubleshooting

### ❌ "TOKEN is not set"
- ตรวจสอบไฟล์ `.env` และตัวแปร TOKEN

### ❌ "Cannot read property 'cache'"
- รอให้บอทเข้าสู่ระบบสมบูรณ์ (check ready event)

### ❌ Slash Commands ไม่ปรากฏ
- รันคำสั่ง `node src/deploy.js` อีกครั้ง
- รีสตาร์ท Discord หรือรีเฟรชเซิร์ฟเวอร์

### ❌ MongoDB Connection Error
- ตรวจสอบ MongoDB ได้ติดตั้งและทำงาน
- ตรวจสอบ MONGODB_URI ถูกต้อง

---

## 📚 ลิงก์ที่มีประโยชน์

- [Discord.js Documentation](https://discord.js.org/)
- [Discord Developer Portal](https://discord.com/developers/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Node.js Documentation](https://nodejs.org/docs/)

---

## 📝 License

MIT License - สามารถใช้งานได้อย่างอิสระ

---

หากมีปัญหาหรือคำถาม สามารถติดต่อได้ :)
