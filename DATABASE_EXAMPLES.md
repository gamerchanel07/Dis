// ตัวอย่าง: วิธีการใช้ Database Models

// ✅ สร้างผู้ใช้ใหม่
const User = require('./models/User');

const newUser = await User.create({
  userId: '123456789',
  username: 'username123',
  guildId: '987654321',
  coins: 100,
  xp: 0,
  level: 1
});

// ✅ ค้นหาผู้ใช้
const user = await User.findOne({ userId: '123456789' });

// ✅ อัปเดตผู้ใช้
user.coins += 50;
await user.save();

// ✅ ค้นหาหลายผู้ใช้
const users = await User.find({ guildId: '987654321' });

// ✅ ลบผู้ใช้
await User.deleteOne({ userId: '123456789' });

// ✅ หมดเวลา (TTL) - ลบอัตโนมัติหลัง 30 วัน
const tempData = await TempModel.create({
  data: 'some data',
  expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
});
