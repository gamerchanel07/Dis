const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const config = require('../../config');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('help')
    .setDescription('แสดงรายการคำสั่งทั้งหมด')
    .setNameLocalization('th', 'ช่วยเหลือ')
    .setDescriptionLocalization('th', 'แสดงรายการคำสั่งทั้งหมด'),
  
  async execute(interaction) {
    const embed = new EmbedBuilder()
      .setColor(config.colors.primary)
      .setTitle('📚 ศูนย์ช่วยเหลือบอท')
      .setDescription('นี่คือคำสั่งที่ฉันสามารถช่วยคุณได้')
      .addFields(
        {
          name: '🛠️ Utility Commands',
          value: '`/ping` - ตรวจสอบการเชื่อมต่อ\n`/help` - แสดงความช่วยเหลือ\n`/profile` - ดูโปรไฟล์ของคุณ',
          inline: false
        },
        {
          name: '🎮 Fun Commands',
          value: '`/dice` - หมุนลูกเต๋า\n`/guess` - เดาตัวเลข',
          inline: false
        },
        {
          name: '💡 Tips',
          value: 'ใช้ `/` เพื่อดูคำสั่งทั้งหมด',
          inline: false
        }
      )
      .setFooter({ text: 'ตั้งค่าบอทโดย ©️ 2024' })
      .setTimestamp();
    
    await interaction.reply({ embeds: [embed] });
  }
};
