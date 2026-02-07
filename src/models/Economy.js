const mongoose = require('mongoose');

const economySchema = new mongoose.Schema({
  userId: { type: String, required: true },
  guildId: { type: String, required: true },
  
  coins: { type: Number, default: 0 },
  bank: { type: Number, default: 0 },
  totalEarned: { type: Number, default: 0 },
  totalSpent: { type: Number, default: 0 },
  
  lastDailyTime: Date,
  lastWorkTime: Date,
  
  inventory: [{
    itemId: String,
    itemName: String,
    quantity: Number
  }],
  
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Economy', economySchema);
