const { EmbedBuilder } = require('discord.js');
const logger = require('../utils/logger');

module.exports = {
  name: 'guildMemberAdd',
  
  async execute(member) {
    logger.info(`สมาชิกใหม่เข้าร่วม: ${member.user.username}`);
    
    try {
      // ส่งข้อมูลต้อนรับไปยังช่องทั่วไป (ถ้ามี)
      const welcomeChannel = member.guild.channels.cache.find(
        ch => ch.name.includes('general') || ch.name.includes('welcome')
      );
      
      if (welcomeChannel && welcomeChannel.isTextBased()) {
        const embed = new EmbedBuilder()
          .setColor('#5865F2')
          .setTitle('🎉 ยินดีต้อนรับ!')
          .setDescription(`ยินดีต้อนรับ ${member.user} เข้าสู่เซิร์ฟเวอร์!`)
          .setThumbnail(member.user.displayAvatarURL({ dynamic: true }))
          .setFooter({ text: `สมาชิกคนที่ ${member.guild.memberCount}` })
          .setTimestamp();
        
        await welcomeChannel.send({ embeds: [embed] });
      }
    } catch (error) {
      logger.error('ข้อผิดพลาดในการส่งข้อมูลต้อนรับ', error);
    }
  }
};
