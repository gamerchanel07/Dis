const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  userId: { type: String, required: true, unique: true },
  username: String,
  guildId: String,
  
  // ข้อมูลเศรษฐกิจ
  coins: { type: Number, default: 0 },
  bank: { type: Number, default: 0 },
  
  // ข้อมูลระดับ
  xp: { type: Number, default: 0 },
  level: { type: Number, default: 1 },
  
  // ข้อมูลอื่นๆ
  badges: [String],
  dailyClaimTime: Date,
  
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);
