# ❓ FAQ - บ่อยถามบ่อยตอบ

## 🔧 การติดตั้งและการตั้งค่า

### Q: ฉันต้องติดตั้ง MongoDB หรือไม่?
**A:** ไม่จำเป็น ถ้าคุณไม่ต้องการใช้ระบบเศรษฐกิจหรือระดับ คุณสามารถลบ MongoDB URI ออกจาก config ได้

### Q: ฉันสามารถใช้บอทนี้บนเซิร์ฟเวอร์หลายตัวได้หรือไม่?
**A:** ได้ เปลี่ยน GUILD_ID จากรหัสเซิร์ฟเวอร์ที่ต้องการก็ได้

### Q: ฉันสูญหาย TOKEN ไปแล้ว จะทำอย่างไร?
**A:** ไปที่ Discord Developer Portal > Applications > Your Bot > Reset Token

### Q: Bot ยังไม่ปรากฏ Slash Commands ในเซิร์ฟเวอร์
**A:** รัน `node src/deploy.js` แล้วรีเฟรช Discord

---

## 🚀 การใช้งาน

### Q: ฉันสามารถเพิ่มคำสั่งสด ๆ ได้หรือไม่ (Prefix)
**A:** ได้ ดูไฟล์ `DATABASE_EXAMPLES.md` สำหรับตัวอย่าง

### Q: ฉันสามารถเปลี่ยนสีของ Embed ได้หรือไม่?
**A:** ใช่ แก้ไข `config.js` ในส่วน `colors`

### Q: สามารถเพิ่มระบบการจดสมุดได้หรือไม่?
**A:** ได้ ดู `CONTRIBUTING.md` และ `TEMPLATE.js`

### Q: ฉันสามารถใช้ Reaction Roles ได้หรือไม่?
**A:** ได้ สร้าง messageReactionAdd event สำหรับสิ่งนี้

---

## 🐛 การแก้ปัญหา

### Q: "SyntaxError: Unexpected token"
**A:** ตรวจสอบไฟล์ JavaScript ของคุณ มีการสะกดผิดหรือไม่

### Q: "Cannot find module 'discord.js'"
**A:** รัน `npm install` ใหม่

### Q: "ENOENT: no such file or directory"
**A:** ตรวจสอบโครงสร้างไฟล์และชื่อโฟลเดอร์ถูกต้องหรือไม่

### Q: "The specified channel could not be found"
**A:** ตรวจสอบ channel ID ถูกต้องหรือไม่ และบอทมีสิทธิ์อ่านได้หรือไม่

### Q: Bot ช้ามาก
**A:** ตรวจสอบ MongoDB connection, API latency, หรือเปลี่ยนเซิร์ฟเวอร์

---

## 💾 ฐานข้อมูล

### Q: ฉันสามารถ Reset ฐานข้อมูลได้หรือไม่?
**A:** ใช่
```bash
mongodrop discord-bot
```
หรือใช้ MongoDB Compass UI

### Q: ฉันสามารถ Export ข้อมูลได้หรือไม่?
**A:** ใช่
```bash
mongoexport --db discord-bot --collection users --out users.json
```

### Q: ฉันจะดูข้อมูลใน MongoDB ได้อย่างไร?
**A:** ใช้ MongoDB Compass หรือ CLI

---

## 🔐 ความปลอดภัย

### Q: TOKEN ของฉันรั่ว ฉันควรทำอย่างไร?
**A:** ไป Discord Developer Portal > Regenerate Token ทันที

### Q: ฉันสามารถแซนโค้ดได้หรือไม่?
**A:** ได้ แต่สำหรับการใช้ส่วนตัวเท่านั้น ตรวจสอบ LICENSE

### Q: บอทสามารถเห็นข้อความส่วนตัวได้หรือไม่?
**A:** ไม่ เว้นแต่คุณ enable DM Intents

---

## 🌐 Hosting

### Q: ฉันสามารถ Host บอท Gratis ได้หรือไม่?
**A:** ได้ บางตัวเลือก:
- Replit (free tier)
- Heroku (free tier หมดแล้ว)
- Railway (free credits)
- VPS ราคาถูก (Vultr, DigitalOcean)

### Q: ฉันต้อง VPS หรือไม่?
**A:** ไม่จำเป็น แต่อย่างไรก็ตาม VPS ดีกว่าเพราะความเสถียร

### Q: ฉันควร Deploy ที่ไหน?
**A:** ขึ้นอยู่กับ:
- Budget: ประมาณเท่าไหร่?
- Uptime: 24/7 ต้องหรือไม่?
- Performance: ต้องสัง?

---

## 🤖 คุณลักษณะ

### Q: ฉันสามารถเพิ่มระบบ XP/Leveling ได้หรือไม่?
**A:** ได้ ตัวอย่างอยู่ใน `DATABASE_EXAMPLES.md`

### Q: ฉันสามารถเพิ่มระบบ Verification ได้หรือไม่?
**A:** ได้ สร้าง event สำหรับ messageReactionAdd

### Q: ฉันสามารถเพิ่มระบบ Ticketing ได้หรือไม่?
**A:** ได้ โดยใช้ Database + Events

### Q: ฉันสามารถเพิ่มระบบ Logging ได้หรือไม่?
**A:** ได้ ใช้ config.logChannel

---

## 📞 ติดต่อและสนับสนุน

### Q: เกิดปัญหาอื่น ฉันจะได้รับความช่วยเหลือได้ไหน?
**A:** 
- ตรวจสอบ [Discord.js Documentation](https://discord.js.org/)
- ถามใน Discord Communities
- เปิด Issue บน GitHub

### Q: ฉันสามารถมีส่วนร่วมในโปรเจ็กต์ได้หรือไม่?
**A:** ใช่! ตรวจสอบ `CONTRIBUTING.md`

---

## 🚀 Advanced Topics

### Q: ฉันสามารถใช้ Custom Prefix ได้หรือไม่?
**A:** ได้ แก้ไข `config.js` ในส่วน `prefix`

### Q: ฉันสามารถใช้ Sharding ได้หรือไม่?
**A:** ได้ สำหรับบอทขนาดใหญ่ที่ให้บริการเซิร์ฟเวอร์มากมาย

### Q: ฉันสามารถใช้ Cluster ได้หรือไม่?
**A:** ได้ สำหรับ High Availability

---

## ✨ ท้ายสุด

**หากยังมีคำถาม:**
1. ตรวจสอบ Documentation ก่อน
2. ถามใน Discord Communities
3. เปิด Issue

**Happy Coding! 🎉**
