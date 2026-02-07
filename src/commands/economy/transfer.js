const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const Economy = require('../../models/Economy');
const config = require('../../config');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('transfer')
    .setDescription('ส่งเหรียญให้ผู้อื่น')
    .addUserOption(option =>
      option
        .setName('user')
        .setDescription('ผู้ที่จะส่งให้')
        .setRequired(true)
    )
    .addIntegerOption(option =>
      option
        .setName('amount')
        .setDescription('จำนวนเหรียญ')
        .setRequired(true)
        .setMinValue(1)
    ),
  
  
  async execute(interaction) {
    try {
      const recipient = interaction.options.getUser('user');
      const amount = interaction.options.getInteger('amount');
      
      if (recipient.id === interaction.user.id) {
        return await interaction.reply({
          content: '❌ ไม่สามารถส่งเหรียญให้ตัวเอง'
        });
      }
      
      let senderEcon = await Economy.findOne({
        userId: interaction.user.id,
        guildId: interaction.guildId
      });
      
      if (!senderEcon || senderEcon.coins < amount) {
        return await interaction.reply({
          content: '❌ เหรียญไม่เพียงพอ'
        });
      }
      
      let recipientEcon = await Economy.findOne({
        userId: recipient.id,
        guildId: interaction.guildId
      });
      
      if (!recipientEcon) {
        recipientEcon = await Economy.create({
          userId: recipient.id,
          guildId: interaction.guildId,
          coins: amount
        });
      } else {
        recipientEcon.coins += amount;
      }
      
      senderEcon.coins -= amount;
      senderEcon.totalSpent += amount;
      
      await senderEcon.save();
      await recipientEcon.save();
      
      const embed = new EmbedBuilder()
        .setColor(config.colors.success)
        .setTitle('✅ ส่งเหรียญสำเร็จ')
        .addFields(
          { name: 'ส่งให้', value: recipient.username, inline: true },
          { name: 'จำนวน', value: `${amount.toLocaleString()} 💰`, inline: true },
          { name: 'คงเหลือ', value: `${senderEcon.coins.toLocaleString()} 💰`, inline: true }
        )
        .setTimestamp();
      
      await interaction.reply({ embeds: [embed] });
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
