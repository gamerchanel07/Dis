const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const Economy = require('../../models/Economy');
const config = require('../../config');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('balance')
    .setDescription('ตรวจสอบจำนวนเหรียญ')
    .addUserOption(option =>
      option
        .setName('user')
        .setDescription('ผู้ใช้ที่จะตรวจสอบ')
        .setRequired(false)
    ),
  
  async execute(interaction) {
    // Send immediate acknowledgment to prevent timeout
    await interaction.reply({ content: '⏳ กำลังตรวจสอบ...' });
    
    try {
      const user = interaction.options.getUser('user') || interaction.user;
      
      let economy = await Economy.findOne({
        userId: user.id,
        guildId: interaction.guildId
      });
      
      if (!economy) {
        economy = await Economy.create({
          userId: user.id,
          guildId: interaction.guildId,
          coins: 0,
          bank: 0
        });
      }
      
      const embed = new EmbedBuilder()
        .setColor(config.colors.primary)
        .setTitle(`💰 บัญชี ${user.username}`)
        .setThumbnail(user.displayAvatarURL({ dynamic: true }))
        .addFields(
          { name: '👛 กระเป๋า', value: `${economy.coins.toLocaleString()}`, inline: true },
          { name: '🏦 ธนาคาร', value: `${economy.bank.toLocaleString()}`, inline: true },
          { name: '💎 รวม', value: `${(economy.coins + economy.bank).toLocaleString()}`, inline: true },
          { name: '📊 รวมที่ได้', value: `${economy.totalEarned.toLocaleString()}`, inline: true },
          { name: '📉 รวมที่ใช้', value: `${economy.totalSpent.toLocaleString()}`, inline: true }
        )
        .setFooter({ text: `ขอให้โดย ${interaction.user.username}` })
        .setTimestamp();
      
      await interaction.editReply({ content: '', embeds: [embed] });
    } catch (error) {
      try {
        await interaction.editReply({
          content: `❌ เกิดข้อผิดพลาด: ${error.message}`
        });
      } catch (e) {
        // Ignored
      }
    }
  }
};
