const mongoose = require('mongoose');

const musicSchema = new mongoose.Schema({
  guildId: { type: String, required: true },
  userId: { type: String, required: true },
  
  // ข้อมูลเพลง
  trackId: String,
  trackTitle: String,
  trackAuthor: String,
  trackDuration: Number,
  trackUrl: String,
  trackThumbnail: String,
  
  // ข้อมูล Queue
  queueSize: { type: Number, default: 0 },
  isPlaying: { type: Boolean, default: false },
  isPaused: { type: Boolean, default: false },
  
  // สถิติ
  totalPlayed: { type: Number, default: 0 },
  totalSkipped: { type: Number, default: 0 },
  
  // ประวัติ
  recentlyPlayed: [{
    title: String,
    author: String,
    playedAt: { type: Date, default: Date.now }
  }],
  
  // ตั้งค่า
  volume: { type: Number, default: 50, min: 0, max: 100 },
  loop: { type: Boolean, default: false },
  
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Music', musicSchema);
