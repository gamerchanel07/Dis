const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const config = require('../../config');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('skip')
    .setDescription('ข้ามไปเพลงถัดไป'),
  
  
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
      const nextTrack = queue.tracks[0];
      
      queue.node.skip();
      
      const embed = new EmbedBuilder()
        .setColor(config.colors.primary)
        .setTitle('⏭️ ข้ามเพลง')
        .addFields(
          { name: 'ข้ามจาก', value: currentTrack.title, inline: false },
          { name: 'ไปที่', value: nextTrack ? nextTrack.title : 'ไม่มีเพลงถัดไป', inline: false }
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
