# Discord Bot - ระบบบอทดิสคอร์ดแบบครบวงจร

บอทดิสคอร์ดระบบทั้งหมด พร้อมระบบคำสั่ง เหตุการณ์ และการจัดเก็บข้อมูล

## ติดตั้ง

```bash
npm install
```

## การตั้งค่า

สร้างไฟล์ `.env` ในโฟลเดอร์หลัก:

```
TOKEN=your_discord_bot_token_here
CLIENT_ID=your_client_id_here
GUILD_ID=your_guild_id_here
MONGODB_URI=mongodb://localhost:27017/discord-bot
```

## เรียกใช้บอท

```bash
npm start
```

หรือใช้ nodemon สำหรับการพัฒนา:

```bash
npm run dev
```

## โครงสร้างโปรเจ็กต์

```
src/
├── index.js                 # ไฟล์หลัก
├── config.js               # การตั้งค่า
├── setupMusicPlayer.js     # Setup Music Player
├── utils/
│   ├── errorHandler.js     # จัดการข้อผิดพลาด
│   └── logger.js           # บันทึกข้อมูล
├── commands/
│   ├── utility/
│   │   ├── ping.js
│   │   ├── help.js
│   │   └── profile.js
│   ├── fun/
│   │   ├── dice.js
│   │   └── guess.js
│   ├── moderation/
│   │   ├── ban.js
│   │   ├── kick.js
│   │   └── purge.js
│   ├── economy/
│   │   ├── balance.js
│   │   ├── daily.js
│   │   ├── transfer.js
│   │   └── leaderboard.js
│   └── music/              # Music Commands
│       ├── play.js
│       ├── stop.js
│       ├── pause.js
│       ├── resume.js
│       ├── skip.js
│       ├── queue.js
│       ├── now.js
│       ├── loop.js
│       └── volume.js
├── events/
│   ├── ready.js            # เมื่อบอทพร้อม
│   ├── messageCreate.js    # เมื่อได้ข้อความ
│   ├── interactionCreate.js # เมื่อมี interaction
│   └── memberJoin.js       # เมื่อมีสมาชิกเข้า
├── models/
│   ├── User.js
│   ├── Guild.js
│   ├── Economy.js
│   └── Music.js
└── deploy.js               # deployment commands
```

## ฟีเจอร์

- ✅ ระบบคำสั่ง Slash Command
- ✅ ระบบ Prefix Command
- ✅ ระบบระดับสมาชิก (Leveling)
- ✅ ระบบเศรษฐกิจ (Economy)
- ✅ ระบบเหตุการณ์
- ✅ ข้อมูลผู้ใช้ MongoDB
- ✅ ระบบเล่นเพลง (Music Player)

## โปรแกรมที่ต้องใช้

- Node.js v18+
- MongoDB (สำหรับการจัดเก็บข้อมูล)
