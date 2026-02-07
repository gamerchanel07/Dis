const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const config = require('../../config');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('profile')
    .setDescription('ดูโปรไฟล์ของคุณหรือผู้อื่น')
    .addUserOption(option =>
      option
        .setName('user')
        .setDescription('ผู้ใช้ที่จะดูโปรไฟล์')
        .setRequired(false)
    ),
  
  async execute(interaction) {
    try {
      const user = interaction.options.getUser('user') || interaction.user;
      const member = await interaction.guild.members.fetch(user.id);
      
      const embed = new EmbedBuilder()
        .setColor(config.colors.primary)
        .setTitle(`👤 โปรไฟล์ ${user.username}`)
        .setThumbnail(user.displayAvatarURL({ dynamic: true }))
        .addFields(
          {
            name: 'ชื่อผู้ใช้',
            value: `${user.username}#${user.discriminator}`,
            inline: true
          },
          {
            name: 'ID',
            value: user.id,
            inline: true
          },
          {
            name: 'บอท',
            value: user.bot ? 'ใช่' : 'ไม่',
            inline: true
          },
          {
            name: 'สร้างบัญชี',
            value: `<t:${Math.floor(user.createdTimestamp / 1000)}:R>`,
            inline: true
          },
          {
            name: 'เข้าร่วมเซิร์ฟเวอร์',
            value: `<t:${Math.floor(member.joinedTimestamp / 1000)}:R>`,
            inline: true
          },
          {
            name: 'สถานะ',
            value: member.presence?.status || 'unknown',
            inline: true
          }
        )
        .setFooter({ text: `ขอให้โดย ${interaction.user.username}` })
        .setTimestamp();
      
      await interaction.reply({ embeds: [embed] });
    } catch (error) {
      try {
        await interaction.reply({
          content: `❌ เกิดข้อผิดพลาด: ${error.message}`
        });
      } catch (e) {
        // Ignored
      }
    }
  }
};
