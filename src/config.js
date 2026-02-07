const fs = require('fs');
const path = require('path');

require('dotenv').config();

const config = {
  token: process.env.TOKEN,
  clientId: process.env.CLIENT_ID,
  guildId: process.env.GUILD_ID,
  mongodbUri: process.env.MONGODB_URI,
  prefix: process.env.PREFIX || '!',
  
  // สีสำหรับ Embed
  colors: {
    primary: '#5865F2',
    success: '#57F287',
    warning: '#FEE75C',
    error: '#ED4245',
    info: '#00B0F4'
  },
  
  // ค่าเศรษฐกิจ
  economy: {
    baseCurrency: 'coins',
    rewardPerMessage: 10,
    dailyBonus: 500,
    levelUpReward: 100
  },
  
  // ค่าระดับ
  levels: {
    perLevel: 100,
    maxLevel: 100
  },
  
  // ค่า Music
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
};

// ตรวจสอบตัวแปรสำคัญ
const requiredEnvs = ['TOKEN', 'CLIENT_ID', 'GUILD_ID'];
const missingEnvs = requiredEnvs.filter(env => !process.env[env]);

if (missingEnvs.length > 0) {
  console.error(`❌ ตัวแปรสิ่งแวดล้อมที่หายไป: ${missingEnvs.join(', ')}`);
  process.exit(1);
}

module.exports = config;
