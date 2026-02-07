const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const config = require('../../config');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('pause')
    .setDescription('หยุดชั่วคราวการเล่นเพลง'),
  
  async execute(interaction) {
    try {
      const { player } = interaction.client;
      const queue = player.getQueue(interaction.guild);
      
      if (!queue || !queue.isPlaying()) {
        return await interaction.reply({
          content: '❌ ไม่มีเพลงที่เล่นอยู่'
        });
      }
      
      if (queue.node.isPaused()) {
        return await interaction.reply({
          content: '❌ เพลงหยุดชั่วคราวอยู่แล้ว'
        });
      }
      
      const currentTrack = queue.current;
      queue.node.pause();
      
      const embed = new EmbedBuilder()
        .setColor(config.colors.warning)
        .setTitle('⏸️ หยุดชั่วคราวแล้ว')
        .setDescription(`หยุดชั่วคราว: ${currentTrack.title}`)
        .setThumbnail(currentTrack.thumbnail)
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
