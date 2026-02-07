# 🎵 Music System Update - เพิ่มระบบเล่นเพลง

## ✅ เสร็จสิ้น!

ระบบเล่นเพลงสำหรับบอท Discord ของคุณพร้อมแล้ว! 🎶

---

## 📦 สิ่งที่เพิ่ม

### 🎮 Music Commands (9 คำสั่ง)

| คำสั่ง | คำอธิบาย |
|--------|----------|
| `/play <query>` | เล่นเพลงจาก YouTube |
| `/pause` | หยุดชั่วคราว |
| `/resume` | เล่นต่อ |
| `/skip` | ข้ามเพลง |
| `/stop` | หยุดการเล่น |
| `/queue [page]` | ดูรายการเพลง |
| `/now` | ดูเพลงปัจจุบัน |
| `/loop <mode>` | เล่นซ้ำ |
| `/volume <level>` | ปรับเสียง |

### 📦 Dependencies ใหม่

```json
{
  "discord-player": "^6.6.8",
  "@discordjs/voice": "^0.16.1",
  "libsodium-wrappers": "^0.7.13"
}
```

### 💾 Models ใหม่
- `Music.js` - เก็บข้อมูลเพลง

### 🛠️ Setup Files
- `setupMusicPlayer.js` - Initialize music player

### 📚 Documentation
- `MUSIC_GUIDE.md` - คู่มือเล่นเพลง

---

## 🚀 ขั้นตอนการใช้งาน

### 1️⃣ ติดตั้ง Dependencies
```bash
npm install
```

### 2️⃣ ตรวจสอบ intents
ตรวจสอบใน `src/index.js` มี `GatewayIntentBits.GuildVoiceStates` หรือไม่

### 3️⃣ Deploy Commands
```bash
node src/deploy.js
```

### 4️⃣ เรียกใช้บอท
```bash
npm start
```

### 5️⃣ ทดสอบ Music Commands
```
1. เข้าสู่ช่องเสียง
2. /play Bohemian Rhapsody
3. /queue
4. /now
5. /skip
```

---

## 📋 ไฟล์ที่สร้าง

```
src/commands/music/
├── play.js         ✅ เล่นเพลง
├── pause.js        ✅ หยุดชั่วคราว
├── resume.js       ✅ เล่นต่อ
├── skip.js         ✅ ข้ามเพลง
├── stop.js         ✅ หยุดการเล่น
├── queue.js        ✅ ดูคิว
├── now.js          ✅ เพลงปัจจุบัน
├── loop.js         ✅ เล่นซ้ำ
└── volume.js       ✅ ปรับเสียง

src/models/
├── Music.js        ✅ Model

src/
├── setupMusicPlayer.js  ✅ Setup

docs/
└── MUSIC_GUIDE.md  ✅ Guide
```

---

## 💡 Features

✅ Play from YouTube
✅ Queue management
✅ Pause/Resume
✅ Skip tracks
✅ Loop modes (Off, Track, Queue)
✅ Volume control
✅ View now playing
✅ View queue
✅ Auto-disconnect on empty

---

## ⚙️ Configuration

ตั้งค่าใน `src/config.js`:

```javascript
music: {
  defaultVolume: 50,
  maxVolume: 100,
  minVolume: 0,
  defaultLoopMode: false,
  searchLimit: 5,
  playTimeout: 30000,
  leaveOnEmpty: true,
  leaveOnEmptyTimeout: 30000,
  autoSelfDeaf: true
}
```

---

## 🎮 ตัวอย่างการใช้

### ตัวอย่างที่ 1: เล่นเพลง
```
1. /play Despacito
2. เพลงจะเล่น
3. /now - ดูเพลงปัจจุบัน
4. /queue - ดูคิว
```

### ตัวอย่างที่ 2: สร้างพลเลิสต์
```
1. /play เพลง 1
2. /play เพลง 2
3. /play เพลง 3
4. /queue - ดูทั้งหมด
5. /skip - ข้ามไปเพลงถัดไป
```

### ตัวอย่างที่ 3: ปรับเสียง
```
1. /play เพลงที่ชอบ
2. /volume 80 - ปรับเสียงเป็น 80%
3. /volume 50 - ลดเสียง
```

---

## 📊 System Architecture

```
Discord User
    ↓
  /play
    ↓
Command Handler
    ↓
Music Player (discord-player)
    ↓
YouTube Search
    ↓
Voice Connection
    ↓
Guild Voice Channel
    ↓
All Users Hear Music! 🎵
```

---

## 🔧 Troubleshooting

### ❌ "Cannot join voice channel"
✅ ตรวจสอบบอทมีสิทธิ์ Connect

### ❌ "Player not initialized"
✅ ตรวจสอบ index.js มี setupMusicPlayer() หรือไม่

### ❌ "Cannot find module"
✅ รัน `npm install`

### ❌ "No search results"
✅ ลองค้นหาชื่อที่เฉพาะเจาะจง

---

## 📖 ไฟล์ที่ต้องอ่าน

1. **MUSIC_GUIDE.md** - คู่มือเล่นเพลง
2. **src/setupMusicPlayer.js** - ทำความเข้าใจ setup
3. **src/commands/music/play.js** - ศึกษาโครงสร้าง

---

## 🎯 Next Steps

- [ ] ติดตั้ง dependencies
- [ ] ทดสอบ music commands
- [ ] ปรับเสียงตามต้องการ
- [ ] เพิ่มคำสั่ง music เพิ่มเติม
- [ ] สร้าง playlist feature

---

## ✨ Future Enhancements

- [ ] Playlist support
- [ ] Spotify integration
- [ ] Music filters
- [ ] Lyrics display
- [ ] Music statistics
- [ ] Recommendation system

---

## 📞 Support

📖 ดู MUSIC_GUIDE.md สำหรับข้อมูลเพิ่มเติม

---

**Happy Listening! 🎶**

---

**Summary:**
- ✅ 9 music commands
- ✅ Full queue management
- ✅ Volume & loop control
- ✅ Auto-disconnect
- ✅ Complete guide

**Ready to use!** 🚀
