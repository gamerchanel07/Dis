const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const config = require('../../config');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('resume')
    .setDescription('เล่นเพลงต่อจากการหยุดชั่วคราว'),
  
  
  async execute(interaction) {
    try {
      const { player } = interaction.client;
      const queue = player.getQueue(interaction.guild);
      
      if (!queue) {
        return await interaction.reply({
          content: '❌ ไม่มีคิวเพลง'
        });
      }
      
      if (!queue.node.isPaused()) {
        return await interaction.reply({
          content: '❌ เพลงกำลังเล่นอยู่แล้ว'
        });
      }
      
      const currentTrack = queue.current;
      queue.node.resume();
      
      const embed = new EmbedBuilder()
        .setColor(config.colors.success)
        .setTitle('▶️ เล่นต่อแล้ว')
        .setDescription(`เล่นต่อ: ${currentTrack.title}`)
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
