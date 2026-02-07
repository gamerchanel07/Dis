const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const Economy = require('../../models/Economy');
const config = require('../../config');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('daily')
    .setDescription('รับเหรียญรายวัน'),
  
  async execute(interaction) {
    try {
      const dailyAmount = config.economy.dailyBonus || 500;
      const cooldownMs = 24 * 60 * 60 * 1000; // 24 ชั่วโมง
      
      let economy = await Economy.findOne({
        userId: interaction.user.id,
        guildId: interaction.guildId
      });
      
      if (!economy) {
        economy = await Economy.create({
          userId: interaction.user.id,
          guildId: interaction.guildId,
          coins: dailyAmount,
          totalEarned: dailyAmount
        });
      } else {
        const now = new Date();
        const lastDaily = economy.lastDailyTime || new Date(0);
        const timeDiff = now - lastDaily;
        
        if (timeDiff < cooldownMs) {
          const remainingMs = cooldownMs - timeDiff;
          const hours = Math.floor(remainingMs / (1000 * 60 * 60));
          const minutes = Math.floor((remainingMs % (1000 * 60 * 60)) / (1000 * 60));
          
          const embed = new EmbedBuilder()
            .setColor(config.colors.warning)
            .setTitle('⏰ ยังไม่ถึงเวลา')
            .setDescription(`กรุณารอ ${hours} ชั่วโมง ${minutes} นาที`)
            .setTimestamp();
          
          return await interaction.reply({ embeds: [embed] });
        }
        
        economy.coins += dailyAmount;
        economy.totalEarned += dailyAmount;
        economy.lastDailyTime = new Date();
      }
      
      await economy.save();
      
      const embed = new EmbedBuilder()
        .setColor(config.colors.success)
        .setTitle('✅ ได้รับโบนัสรายวัน')
        .addFields(
          { name: 'ได้รับ', value: `+${dailyAmount.toLocaleString()} 💰`, inline: true },
          { name: 'บัญชี', value: `${economy.coins.toLocaleString()} 💰`, inline: true }
        )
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
