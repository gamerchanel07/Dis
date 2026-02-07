# 🎵 Discord Bot - Music System Guide

ระบบเล่นเพลงแบบครบวงจร! 🎶

---

## 📦 Installation

### 1. Install Dependencies
```bash
npm install
```

### 2. Update package.json
ใช้เวอร์ชันล่าสุด:
```bash
npm install discord-player@latest @discordjs/voice libsodium-wrappers
```

---

## 🎮 Music Commands

### ▶️ `/play <query>`
เล่นเพลงจาก YouTube
```
/play ชื่อเพลง
/play https://youtube.com/watch?v=...
```

**Options:**
- `query` - ชื่อเพลงหรือ URL (Required)
- `skip_current` - ข้ามเพลงปัจจุบัน (Optional)

**Example:**
```
/play Bohemian Rhapsody
/play Let Her Go Passenger
```

---

### ⏸️ `/pause`
หยุดชั่วคราวการเล่นเพลง

---

### ▶️ `/resume`
เล่นเพลงต่อจากการหยุดชั่วคราว

---

### ⏹️ `/stop`
หยุดการเล่นและลบคิว

---

### ⏭️ `/skip`
ข้ามไปเพลงถัดไป

---

### 🎵 `/now`
ดูเพลงที่กำลังเล่น
- แสดงชื่อเพลง
- ศิลปิน
- ความก้าวหน้า
- ผู้ขอ

---

### 📋 `/queue [page]`
ดูรายการเพลงทั้งหมด
- แสดง 10 เพลงต่อหน้า
- เนวิเกต หน้าต่างๆ

**Options:**
- `page` - หน้า (Optional, ค่าเริ่มต้น: 1)

**Example:**
```
/queue
/queue page:2
/queue page:3
```

---

## 🔧 Setup

### 1. Intents ที่ต้องใช้
```javascript
// ใน index.js
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildVoiceStates  // ⭐ Important!
  ]
});
```

### 2. Initialize Music Player
```javascript
// ใน index.js หลังสร้าง client
const { Player } = require('discord-player');
const player = new Player(client);

client.player = player;

player.on('error', (queue, error) => {
  console.error(`[Music Error] ${error.message}`);
});

player.on('connectionError', (queue, error) => {
  console.error(`[Connection Error] ${error.message}`);
});
```

### 3. ตรวจสอบ Permissions
บอทต้องมีสิทธิ์:
- ✅ Connect - เข้าสู่ช่องเสียง
- ✅ Speak - พูดในช่องเสียง
- ✅ Use Voice Activity - ใช้เสียงอัตโนมัติ

---

## 📖 วิธีการใช้

### สำหรับผู้เริ่มต้น

1. **เข้าสู่ช่องเสียง**
   - คลิกที่ช่องเสียง

2. **เล่นเพลง**
   - `/play ชื่อเพลง`

3. **จัดการการเล่น**
   - `/pause` - หยุดชั่วคราว
   - `/resume` - เล่นต่อ
   - `/skip` - ข้ามเพลง

4. **ดูคิว**
   - `/queue` - ดูรายการ

### สำหรับผู้ที่ต้องการคุณลักษณะขั้นสูง

- **Playlist** - เพิ่มเพลงหลายเพลง
- **Filters** - เพิ่มเอฟเฟกต์เสียง
- **Equalizer** - ปรับคุณภาพเสียง

---

## 🎯 ตัวอย่างการใช้

### ตัวอย่าง 1: เล่นเพลงทั่วไป
```
1. /play Despacito
   → เพลงจะเพิ่มเข้าคิว
   
2. /queue
   → ตรวจสอบรายการ
   
3. /now
   → ดูเพลงปัจจุบัน
```

### ตัวอย่าง 2: สร้างพลเลิสต์
```
1. /play เพลง 1
2. /play เพลง 2
3. /play เพลง 3
4. /queue
   → ดูรายการทั้งหมด
```

### ตัวอย่าง 3: ข้ามเพลง
```
1. /skip
   → ข้ามไปเพลงถัดไป
   
2. /now
   → ตรวจสอบเพลงใหม่
```

---

## ⚙️ Configuration

สามารถตั้งค่าใน `src/config.js`:

```javascript
music: {
  defaultVolume: 50,           // เสียงเริ่มต้น (0-100)
  maxVolume: 100,              // เสียงสูงสุด
  minVolume: 0,                // เสียงต่ำสุด
  defaultLoopMode: false,      // เล่นซ้ำเริ่มต้น
  searchLimit: 5,              // จำนวนผลการค้นหา
  playTimeout: 30000,          // Timeout การเล่น (ms)
  leaveOnEmpty: true,          // ออกถ้าไม่มีคน
  leaveOnEmptyTimeout: 30000,  // Timeout ออก (ms)
  autoSelfDeaf: true           // ปิดเสียงอัตโนมัติ
}
```

---

## 🐛 Troubleshooting

### ❌ "Cannot join voice channel"
✅ **วิธีแก้:**
- ตรวจสอบบอทมีสิทธิ์ Connect หรือไม่
- ตรวจสอบช่องเสียงไม่ได้ถูกจำกัด

### ❌ "Player not initialized"
✅ **วิธีแก้:**
- ตรวจสอบ index.js มี Player setup หรือไม่
- ตรวจสอบ intents รวม GuildVoiceStates

### ❌ "No search results"
✅ **วิธีแก้:**
- ลองค้นหาด้วยชื่อเพลงที่เฉพาะเจาะจง
- ลองใส่ URL YouTube โดยตรง

### ❌ "Connection timeout"
✅ **วิธีแก้:**
- ตรวจสอบการเชื่อมต่อ internet
- ลองออกและเข้า voice channel อีกครั้ง

---

## 📚 ขั้นตอนสำหรับพัฒนา

### เพิ่มคำสั่งเสียงใหม่

สร้าง `src/commands/music/[command].js`:

```javascript
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('mycommand')
    .setDescription('คำอธิบาย'),
  
  async execute(interaction) {
    await interaction.deferReply();
    
    const { player } = interaction.client;
    const queue = player.getQueue(interaction.guild);
    
    if (!queue) {
      return await interaction.editReply('No queue');
    }
    
    // เขียนตรรมชาติของคำสั่ง
    
    await interaction.editReply('Done!');
  }
};
```

### Deploy Commands
```bash
node src/deploy.js
```

---

## 🎵 Source ที่รองรับ

- ✅ YouTube
- ✅ YouTube Music
- ✅ SoundCloud
- ✅ Spotify (ผ่าน YouTube)

---

## 📊 Model Schema

### Music Model
```javascript
{
  guildId: String,           // ID เซิร์ฟเวอร์
  userId: String,            // ID ผู้ใช้
  trackTitle: String,        // ชื่อเพลง
  trackAuthor: String,       // ศิลปิน
  trackDuration: Number,     // ความยาว
  queueSize: Number,         // จำนวนเพลงในคิว
  isPlaying: Boolean,        // กำลังเล่น?
  totalPlayed: Number,       // รวมเล่น
  totalSkipped: Number,      // รวมข้าม
  recentlyPlayed: Array,     // ประวัติเพลง
  volume: Number,            // เสียง (0-100)
  loop: Boolean              // เล่นซ้ำ?
}
```

---

## 💾 Database Integration

Music Model เก็บข้อมูล:
- เพลงที่เล่น
- ประวัติเพลง
- ตั้งค่าเพลง
- สถิติ

---

## 🌟 Features

✅ Play from YouTube
✅ Queue management
✅ Pause/Resume
✅ Skip tracks
✅ View now playing
✅ Loop mode (soon)
✅ Volume control (soon)
✅ Playlist support (soon)

---

## 🚀 Future Enhancements

- [ ] Volume control
- [ ] Equalizer
- [ ] Playlist support
- [ ] Lyrics display
- [ ] Search filters
- [ ] Song recommendations
- [ ] Music statistics

---

## 📞 Support

- ❓ FAQ: ดู FAQ.md
- 🐛 Issues: ดู CHECKLIST.md
- 💻 Development: ดู CONTRIBUTING.md

---

**Happy Listening! 🎶**
