# Contributing Guide - แนวทางการมีส่วนร่วม

## วิธีการเพิ่มคำสั่ง

### 1. สร้างไฟล์คำสั่ง

สร้างไฟล์ในโฟลเดอร์ `src/commands/[category]/[command-name].js`

**ตัวอย่าง** - `/src/commands/utility/hello.js`:

```javascript
const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('hello')
    .setDescription('กล่าวสวัสดี')
    .addUserOption(option =>
      option
        .setName('user')
        .setDescription('ผู้ใช้ที่จะกล่าวสวัสดี')
        .setRequired(false)
    ),
  
  async execute(interaction) {
    const user = interaction.options.getUser('user') || interaction.user;
    
    const embed = new EmbedBuilder()
      .setTitle(`สวัสดี ${user.username}!`)
      .setColor('#5865F2');
    
    await interaction.reply({ embeds: [embed] });
  }
};
```

### 2. ปรับใช้คำสั่ง

```bash
node src/deploy.js
```

### 3. เรียกใช้บอท

```bash
npm start
```

---

## วิธีการเพิ่มเหตุการณ์

สร้างไฟล์ `src/events/[event-name].js`:

```javascript
module.exports = {
  name: 'messageCreate',  // ชื่อเหตุการณ์
  once: false,            // ถ้าเป็น true จะเกิดเพียงครั้งเดียว
  
  async execute(message) {
    if (message.author.bot) return;
    console.log(`ข้อความจาก ${message.author.username}: ${message.content}`);
  }
};
```

---

## Standard ของรหัส

- ใช้ `const` สำหรับตัวแปรทั่วไป
- ใช้ Thai comments สำหรับคำอธิบาย
- ใช้ `async/await` แทน callbacks
- ตรวจสอบการเกิดข้อผิดพลาด
- ใช้ logger สำหรับบันทึก

---

## Naming Conventions

- ชื่อไฟล์: `kebab-case` (lowercase-with-dashes)
- ชื่อตัวแปร: `camelCase`
- ชื่อคลาส: `PascalCase`
- ชื่อคำสั่ง: ตัวพิมพ์เล็กทั้งหมด

---

## Testing

ก่อนส่ง PR ให้ตรวจสอบ:

1. ✅ ไม่มี syntax errors
2. ✅ คำสั่งทำงานอย่างถูกต้อง
3. ✅ ไม่มี console errors
4. ✅ มี error handling
5. ✅ ใช้ embeds เมื่อเหมาะสม

---

## สำเร็จ!

หากมีคำถาม สามารถถามได้ :)
