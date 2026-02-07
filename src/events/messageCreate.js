const logger = require('../utils/logger');
const Economy = require('../models/Economy');
const config = require('../config');

module.exports = {
  name: 'messageCreate',
  
  async execute(message) {
    // ไม่ตอบสนองต่อบอท
    if (message.author.bot) return;
    
    // ไม่ตอบสนองต่อข้อความในโดเมนส่วนตัว
    if (message.channel.isDMBased()) return;
    
    // ให้เหรียญสำหรับการส่งข้อความ
    try {
      let economy = await Economy.findOne({
        userId: message.author.id,
        guildId: message.guildId
      });
      
      if (!economy) {
        economy = await Economy.create({
          userId: message.author.id,
          guildId: message.guildId,
          coins: config.economy.rewardPerMessage
        });
      } else {
        economy.coins += config.economy.rewardPerMessage;
        economy.totalEarned += config.economy.rewardPerMessage;
        await economy.save();
      }
    } catch (error) {
      logger.debug(`ไม่สามารถให้เหรียญ: ${error.message}`);
    }
    
    // ตรวจสอบการพูดถึง (mention)
    if (message.mentions.has(message.client.user)) {
      await message.reply({
        content: `สวัสดี ${message.author}! ใช้ \`/help\` เพื่อดูคำสั่ง`
      });
    }
  }
};
