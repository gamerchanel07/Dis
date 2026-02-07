const mongoose = require('mongoose');

const guildSchema = new mongoose.Schema({
  guildId: { type: String, required: true, unique: true },
  guildName: String,
  
  // การตั้งค่า
  prefix: { type: String, default: '!' },
  logChannel: String,
  welcomeChannel: String,
  
  // ฟีเจอร์
  automodEnabled: { type: Boolean, default: false },
  levelingEnabled: { type: Boolean, default: true },
  economyEnabled: { type: Boolean, default: true },
  
  // สถิติ
  totalMembers: Number,
  
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Guild', guildSchema);
