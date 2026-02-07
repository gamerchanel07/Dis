const { Client, GatewayIntentBits, Collection } = require('discord.js');
const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config();

const config = require('./config');
const logger = require('./utils/logger');
const { setupMusicPlayer } = require('./setupMusicPlayer');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.DirectMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildPresences,
    GatewayIntentBits.GuildVoiceStates
  ]
});

// สร้าง Collection สำหรับคำสั่ง
client.commands = new Collection();

// โหลดคำสั่ง
logger.info('กำลังโหลดคำสั่ง...');
const commandsPath = path.join(__dirname, 'commands');
const commandFolders = fs.readdirSync(commandsPath).filter(folder => 
  fs.statSync(path.join(commandsPath, folder)).isDirectory()
);

for (const folder of commandFolders) {
  const folderPath = path.join(commandsPath, folder);
  const commandFiles = fs.readdirSync(folderPath).filter(file => file.endsWith('.js'));
  
  for (const file of commandFiles) {
    const filePath = path.join(folderPath, file);
    const command = require(filePath);
    
    if ('data' in command && 'execute' in command) {
      client.commands.set(command.data.name, command);
      logger.success(`✓ โหลดคำสั่ง: ${command.data.name}`);
    } else {
      logger.warn(`⚠️ ข้ามไฟล์: ${file} (ไม่มีข้อมูลที่จำเป็น)`);
    }
  }
}

// โหลดเหตุการณ์
logger.info('กำลังโหลดเหตุการณ์...');
const eventsPath = path.join(__dirname, 'events');
const eventFiles = fs.readdirSync(eventsPath).filter(file => file.endsWith('.js'));

for (const file of eventFiles) {
  const filePath = path.join(eventsPath, file);
  const event = require(filePath);
  
  if (event.once) {
    client.once(event.name, (...args) => event.execute(...args));
  } else {
    client.on(event.name, (...args) => event.execute(...args));
  }
  
  logger.success(`✓ โหลดเหตุการณ์: ${event.name}`);
}

// Setup Music Player
setupMusicPlayer(client);

// เชื่อมต่อ MongoDB
async function connectDatabase() {
  try {
    if (config.mongodbUri) {
      logger.info('กำลังเชื่อมต่อ MongoDB...');
      await mongoose.connect(config.mongodbUri);
      logger.success('เชื่อมต่อ MongoDB สำเร็จ');
    }
  } catch (error) {
    logger.error('ล้มเหลวในการเชื่อมต่อ MongoDB', error);
  }
}

// เข้าสู่ระบบบอท
async function startBot() {
  try {
    await connectDatabase();
    await client.login(config.token);
  } catch (error) {
    logger.error('ล้มเหลวในการเข้าสู่ระบบ', error);
    process.exit(1);
  }
}

startBot();

// จัดการข้อผิดพลาด
process.on('unhandledRejection', error => {
  logger.error('Unhandled Promise Rejection', error);
});

process.on('uncaughtException', error => {
  logger.error('Uncaught Exception', error);
  process.exit(1);
});

module.exports = client;
