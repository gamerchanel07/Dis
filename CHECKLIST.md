# ✅ Discord Bot Setup Checklist

## 🎯 ขั้นตอนสำหรับสร้าง Discord Bot

### ✅ Phase 1: ตั้งค่าเบื้องต้น
- [ ] ติดตั้ง Node.js v18+
- [ ] ติดตั้ง MongoDB (ถ้าต้องการ)
- [ ] Clone หรือสร้างโปรเจ็กต์ใหม่
- [ ] รัน `npm install`

### ✅ Phase 2: Discord Developer Setup
- [ ] สร้างแอปพลิเคชันที่ [Discord Developer Portal](https://discord.com/developers/applications)
- [ ] คัดลอก **Client ID**
- [ ] ไปที่ Bot แล้วคลิก "Add Bot"
- [ ] คัดลอก **TOKEN** (เก็บให้ปลอดภัย!)
- [ ] เปิด "Message Content Intent"
- [ ] เปิด "Server Members Intent"
- [ ] ไปที่ OAuth2 > URL Generator
  - [ ] เลือก `bot` scope
  - [ ] เลือก permissions (send messages, embed links, etc)
  - [ ] คัดลอก URL และเปิดในเบราว์เซอร์
  - [ ] เลือกเซิร์ฟเวอร์

### ✅ Phase 3: Environment Setup
- [ ] สร้างไฟล์ `.env` จากตัวอย่าง
- [ ] ใส่ TOKEN ใน `.env`
- [ ] ใส่ CLIENT_ID ใน `.env`
- [ ] ขอ Guild ID จากเซิร์ฟเวอร์ (Developer Mode)
- [ ] ใส่ GUILD_ID ใน `.env`
- [ ] ตั้งค่า MONGODB_URI (ถ้าใช้งาน)

### ✅ Phase 4: Deploy & Test
- [ ] รัน `node src/deploy.js` (deploy Slash Commands)
- [ ] รัน `npm start`
- [ ] ตรวจสอบบอทเข้าสู่ระบบใน console
- [ ] ลองใช้ `/ping` ในเซิร์ฟเวอร์
- [ ] ลองใช้ `/help` เพื่อดูคำสั่ง

### ✅ Phase 5: Customization
- [ ] แก้ไข config.js ตามต้องการ
- [ ] เพิ่มคำสั่งใหม่ใน commands/
- [ ] เพิ่มเหตุการณ์ใหม่ใน events/
- [ ] ปรับปรุง Models ตามต้องการ

### ✅ Phase 6: Production
- [ ] ตั้งค่า `DEBUG=false`
- [ ] ตรวจสอบ error handling
- [ ] ตั้งค่า Logger
- [ ] สร้าง backup database
- [ ] Deploy บนเซิร์ฟเวอร์ (VPS/Cloud)

---

## 🔒 Security Checklist

- [ ] ไม่ share TOKEN กับใคร
- [ ] เพิ่ม `.env` ใน `.gitignore`
- [ ] ไม่ commit `.env` ไปที่ GitHub
- [ ] ใช้ environment variables ทั้งหมด
- [ ] ตรวจสอบ permissions ที่เหมาะสม
- [ ] Enable 2FA ใน Discord Account
- [ ] ตั้งค่า rate limiting

---

## 🛠️ Bot Permissions Needed

- [ ] Send Messages
- [ ] Embed Links
- [ ] Read Message History
- [ ] Mention @everyone, @here, @all
- [ ] Use Slash Commands
- [ ] Manage Messages (สำหรับ purge)
- [ ] Ban Members
- [ ] Kick Members
- [ ] Manage Roles
- [ ] View Channels

---

## 📋 Commands to Implement

### Utility
- [x] /ping
- [x] /help
- [x] /profile

### Fun
- [x] /dice
- [x] /guess

### Moderation
- [x] /ban
- [x] /kick
- [x] /purge

### Economy
- [x] /balance
- [x] /daily
- [x] /transfer
- [x] /leaderboard

### Future Commands
- [ ] /work (ทำงานหาเหรียญ)
- [ ] /shop (ร้านของ)
- [ ] /inventory (สำหรับ items)
- [ ] /stats (สถิติ)

---

## 🐛 Common Issues & Solutions

| ปัญหา | วิธีแก้ |
|-------|--------|
| "TOKEN is not set" | ตรวจสอบ .env มี TOKEN หรือไม่ |
| "Cannot read property" | รอให้บอทเข้าสู่ระบบเสร็จ |
| Slash Commands ไม่ปรากฏ | รัน `node src/deploy.js` |
| MongoDB Connection Error | ตรวจสอบ MongoDB ทำงานหรือไม่ |
| Bot doesn't respond | ตรวจสอบ Intents ใน config |

---

## 📞 Useful Links

- [Discord.js Docs](https://discord.js.org/)
- [Discord API](https://discord.com/developers/docs)
- [MongoDB Docs](https://docs.mongodb.com/)

---

## ✨ ท้ายสุด

- [ ] สร้างไฟล์ `.gitignore`
- [ ] สร้าง README.md ที่ดี
- [ ] สร้าง LICENSE
- [ ] Push ไป GitHub
- [ ] แบ่งปันกับเพื่อน! 🚀

---

**สำเร็จ! ยินดีกับบอทใหม่ของคุณ! 🎉**
