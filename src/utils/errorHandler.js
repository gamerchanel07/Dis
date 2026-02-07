const { EmbedBuilder } = require('discord.js');
const config = require('../config');

const errorHandler = {
  // ส่งข้อมูลข้อผิดพลาด
  sendError: async (interaction, message, error = null) => {
    const embed = new EmbedBuilder()
      .setColor(config.colors.error)
      .setTitle('❌ เกิดข้อผิดพลาด')
      .setDescription(message)
      .setTimestamp();
    
    if (error) {
      embed.addFields({
        name: 'รายละเอียด',
        value: `\`\`\`${error.message}\`\`\``
      });
    }
    
    try {
      if (interaction.replied || interaction.deferred) {
        await interaction.editReply({ embeds: [embed] });
      } else {
        await interaction.reply({ embeds: [embed], ephemeral: true });
      }
    } catch (err) {
      console.error('ไม่สามารถส่งข้อมูลข้อผิดพลาด:', err);
    }
  },
  
  // ส่งข้อความสำเร็จ
  sendSuccess: async (interaction, message, data = null) => {
    const embed = new EmbedBuilder()
      .setColor(config.colors.success)
      .setTitle('✅ สำเร็จ')
      .setDescription(message)
      .setTimestamp();
    
    if (data) {
      Object.entries(data).forEach(([key, value]) => {
        embed.addFields({ name: key, value: String(value), inline: true });
      });
    }
    
    try {
      if (interaction.replied || interaction.deferred) {
        await interaction.editReply({ embeds: [embed] });
      } else {
        await interaction.reply({ embeds: [embed] });
      }
    } catch (err) {
      console.error('ไม่สามารถส่งข้อมูลสำเร็จ:', err);
    }
  }
};

module.exports = errorHandler;
