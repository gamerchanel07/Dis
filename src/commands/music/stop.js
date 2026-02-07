const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const config = require('../../config');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('stop')
    .setDescription('หยุดเล่นเพลง'),
  
  
  async execute(interaction) {
    try {
      const { player } = interaction.client;
      const queue = player.getQueue(interaction.guild);
      
      if (!queue || !queue.isPlaying()) {
        return await interaction.reply({
          content: '❌ ไม่มีเพลงที่เล่นอยู่'
        });
      }
      
      const currentTrack = queue.current;
      
      queue.destroy();
      
      const embed = new EmbedBuilder()
        .setColor(config.colors.warning)
        .setTitle('⏹️ หยุดการเล่นแล้ว')
        .setDescription(`หยุดการเล่น: ${currentTrack.title}`)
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
