const logger = require('../utils/logger');
const errorHandler = require('../utils/errorHandler');

module.exports = {
  name: 'interactionCreate',
  
  async execute(interaction) {
    if (!interaction.isCommand()) return;
    
    const command = interaction.client.commands.get(interaction.commandName);
    
    if (!command) {
      logger.warn(`ไม่พบคำสั่ง: ${interaction.commandName}`);
      return;
    }
    
    try {
      logger.info(`กำลังทำงาน: ${interaction.commandName} โดย ${interaction.user.username}`);
      await command.execute(interaction);
      logger.success(`เสร็จสิ้น: ${interaction.commandName}`);
    } catch (error) {
      logger.error(`ข้อผิดพลาดในคำสั่ง ${interaction.commandName}`, error);
      
      try {
        await errorHandler.sendError(
          interaction,
          'เกิดข้อผิดพลาดขณะทำงานคำสั่ง',
          error
        );
      } catch (handlerError) {
        logger.error(`ไม่สามารถส่งข้อมูลข้อผิดพลาด: ${handlerError.message}`);
      }
    }
  }
};
