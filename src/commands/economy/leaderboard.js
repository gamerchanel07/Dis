const { SlashCommandBuilder, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');
const config = require('../../config');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('leaderboard')
    .setDescription('ดูลำดับตัวอักษรของผู้เล่น')
    .addIntegerOption(option =>
      option
        .setName('page')
        .setDescription('หน้า (ค่าเริ่มต้น: 1)')
        .setRequired(false)
        .setMinValue(1)
    ),
  
  
  async execute(interaction) {
    try {
      const Economy = require('../../models/Economy');
      const page = interaction.options.getInteger('page') || 1;
      const pageSize = 10;
      const skip = (page - 1) * pageSize;
      
      // ค่าหา top users
      const topUsers = await Economy.find({ guildId: interaction.guildId })
        .sort({ coins: -1 })
        .limit(pageSize)
        .skip(skip);
      
      const totalUsers = await Economy.countDocuments({ guildId: interaction.guildId });
      const totalPages = Math.ceil(totalUsers / pageSize);
      
      if (topUsers.length === 0) {
        return await interaction.reply({
          content: '❌ ยังไม่มีผู้ใช้ในลำดับตัวอักษร'
        });
      }
      
      let description = '';
      topUsers.forEach((user, index) => {
        const rank = skip + index + 1;
        const medal = rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : `${rank}.`;
        description += `${medal} <@${user.userId}> - **${user.coins.toLocaleString()}** 💰\n`;
      });
      
      const embed = new EmbedBuilder()
        .setColor(config.colors.primary)
        .setTitle('💰 ลำดับตัวอักษร')
        .setDescription(description)
        .setFooter({ text: `หน้า ${page}/${totalPages} • รวม ${totalUsers} ผู้ใช้` })
        .setTimestamp();
      
      const row = new ActionRowBuilder()
        .addComponents(
          new ButtonBuilder()
            .setCustomId('leaderboard_prev')
            .setLabel('◀ ก่อนหน้า')
            .setStyle(ButtonStyle.Secondary)
            .setDisabled(page === 1),
          new ButtonBuilder()
            .setCustomId('leaderboard_next')
            .setLabel('ถัดไป ▶')
            .setStyle(ButtonStyle.Secondary)
            .setDisabled(page === totalPages)
        );
      
      await interaction.reply({ embeds: [embed], components: [row] });
    } catch (error) {
      try {
        if (!interaction.replied) {
          await interaction.reply({
            content: `❌ เกิดข้อผิดพลาด: ${error.message}`
          });
        }
      } catch (e) {
        // Ignored
      }
    }
  }
};
