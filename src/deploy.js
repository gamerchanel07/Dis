const { REST, Routes } = require('discord.js');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const config = require('./config');
const logger = require('./utils/logger');

const commands = [];
const commandsPath = path.join(__dirname, 'commands');
const commandFolders = fs.readdirSync(commandsPath).filter(folder => 
  fs.statSync(path.join(commandsPath, folder)).isDirectory()
);

// รวบรวมคำสั่งทั้งหมด
for (const folder of commandFolders) {
  const folderPath = path.join(commandsPath, folder);
  const commandFiles = fs.readdirSync(folderPath).filter(file => file.endsWith('.js'));
  
  for (const file of commandFiles) {
    const filePath = path.join(folderPath, file);
    const command = require(filePath);
    
    if ('data' in command) {
      commands.push(command.data.toJSON());
    }
  }
}

// สร้าง REST client
const rest = new REST().setToken(config.token);

// ฟังก์ชันปรับใช้คำสั่ง
async function deployCommands() {
  try {
    logger.info(`เริ่มการปรับใช้ ${commands.length} คำสั่ง`);
    
    const data = await rest.put(
      Routes.applicationGuildCommands(config.clientId, config.guildId),
      { body: commands }
    );
    
    logger.success(`ปรับใช้ ${data.length} คำสั่ง Slash Command สำเร็จ`);
  } catch (error) {
    logger.error('ล้มเหลวในการปรับใช้คำสั่ง', error);
    process.exit(1);
  }
}

// เรียกใช้การปรับใช้
deployCommands();
