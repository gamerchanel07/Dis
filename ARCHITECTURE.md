# 🏗️ สถาปัตยกรรมบอท

## โครงสร้างโปรเจ็กต์

```
discord-bot/
├── src/
│   ├── index.js                 # จุดเข้า + โหลด commands/events
│   ├── config.js               # ตัวแปรทั่วไป
│   ├── deploy.js               # ปรับใช้ Slash Commands
│   │
│   ├── commands/               # โฟลเดอร์คำสั่ง
│   │   ├── utility/            # คำสั่ง General
│   │   │   ├── ping.js
│   │   │   ├── help.js
│   │   │   └── profile.js
│   │   ├── moderation/         # คำสั่ง Mod
│   │   │   ├── ban.js
│   │   │   ├── kick.js
│   │   │   └── purge.js
│   │   ├── fun/                # คำสั่ง Fun
│   │   │   ├── dice.js
│   │   │   └── guess.js
│   │   └── economy/            # คำสั่ง Economy
│   │       ├── balance.js
│   │       ├── daily.js
│   │       ├── transfer.js
│   │       └── leaderboard.js
│   │
│   ├── events/                 # โฟลเดอร์เหตุการณ์
│   │   ├── ready.js            # เมื่อบอทพร้อม
│   │   ├── messageCreate.js    # ข้อความใหม่
│   │   ├── interactionCreate.js # Slash Commands
│   │   └── guildMemberAdd.js   # สมาชิกเข้า
│   │
│   ├── models/                 # Database Models
│   │   ├── User.js
│   │   ├── Guild.js
│   │   └── Economy.js
│   │
│   └── utils/                  # ฟังก์ชันช่วย
│       ├── logger.js           # บันทึก
│       └── errorHandler.js     # จัดการข้อผิดพลาด
│
├── .env                        # ตัวแปรสิ่งแวดล้อม
├── .env.example               # ตัวอย่าง .env
├── .gitignore                 # ไฟล์ Git ignore
├── package.json               # Dependencies
├── README.md                  # README หลัก
├── INSTALLATION.md            # คู่มือติดตั้ง
├── QUICKSTART.md             # เริ่มต้นเร็ว
├── CONTRIBUTING.md           # คู่มือการมีส่วนร่วม
└── DATABASE_EXAMPLES.md      # ตัวอย่าง Database
```

---

## 🔄 ลำดับการทำงาน

### 1. เริ่มต้นบอท
```
index.js
  ↓
config.js (โหลดตัวแปร)
  ↓
models/ (เชื่อมต่อ MongoDB)
  ↓
commands/ (โหลดคำสั่ง)
  ↓
events/ (รจเหตุการณ์)
  ↓
client.login() (เข้าสู่ระบบ)
```

### 2. Slash Command Flow
```
User: /command
  ↓
Discord API
  ↓
interactionCreate event
  ↓
command.execute(interaction)
  ↓
Database (if needed)
  ↓
Reply to user
```

### 3. Message Event Flow
```
Message sent
  ↓
messageCreate event
  ↓
Award coins (Economy)
  ↓
Check mentions
  ↓
Reply if mentioned
```

---

## 🛠️ ส่วนประกอบหลัก

### Config (`config.js`)
- TOKEN, CLIENT_ID, GUILD_ID
- Colors, Economy values
- Leveling settings

### Commands
- SlashCommandBuilder
- execute() function
- Error handling

### Events
- Event name
- Execute function
- Database operations

### Models
- User (profile, xp, level)
- Guild (settings)
- Economy (coins, bank, inventory)

### Utils
- Logger (info, success, error, warn)
- ErrorHandler (embed error messages)

---

## 📊 Database Schema

### User Model
```
userId: String (unique)
username: String
guildId: String
coins: Number
bank: Number
xp: Number
level: Number
badges: [String]
createdAt: Date
```

### Economy Model
```
userId: String
guildId: String
coins: Number
bank: Number
totalEarned: Number
totalSpent: Number
lastDailyTime: Date
inventory: [{ itemId, itemName, quantity }]
```

---

## 🔐 ระดับสิทธิ์

```
Owner → Admin → Mod → Member
```

- **Owner**: ทั้งหมด
- **Admin**: Ban, Kick, Settings
- **Mod**: Purge, Mute
- **Member**: Basic commands

---

## 🚀 วิธีการอัปเดต

1. แก้ไขไฟล์
2. รัน `node src/deploy.js` (สำหรับ Slash Commands)
3. รีสตาร์ท: `npm start`

---

## 💾 Backup & Restore

### Backup Database
```bash
mongodump --uri="mongodb://localhost:27017/discord-bot" --out=./backup
```

### Restore Database
```bash
mongorestore --uri="mongodb://localhost:27017/discord-bot" ./backup/discord-bot
```

---

## 🐛 Debugging

เปิด Debug mode:
```bash
DEBUG=true npm start
```

Log เพิ่มเติม:
```javascript
logger.debug('ข้อมูล');
```

---

สำเร็จ! 🎉
