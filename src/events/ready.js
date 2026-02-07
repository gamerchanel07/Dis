const logger = require('../utils/logger');

module.exports = {
  name: 'ready',
  once: true,
  
  async execute(client) {
    logger.success(`บอทพร้อมแล้ว! ชื่อ: ${client.user.username}`);
    logger.info(`ทำหน้าที่ใน ${client.guilds.cache.size} เซิร์ฟเวอร์`);
    
    // ตั้งสถานะบอท
    client.user.setPresence({
      activities: [{
        name: '/help สำหรับความช่วยเหลือ',
        type: 'WATCHING'
      }],
      status: 'online'
    });
  }
};
