const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const config = require('../../config');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('now')
    .setDescription('ดูเพลงที่กำลังเล่น'),
  
  
  async execute(interaction) {
    try {
      const { player } = interaction.client;
      const queue = player.getQueue(interaction.guild);
      
      if (!queue || !queue.isPlaying()) {
        return await interaction.reply({
          content: '❌ ไม่มีเพลงที่เล่นอยู่'
        });
      }
      
      const track = queue.current;
      const progress = queue.node.createProgressBar();
      
      const embed = new EmbedBuilder()
        .setColor(config.colors.primary)
        .setTitle('🎵 เพลงที่กำลังเล่น')
        .setDescription(`**${track.title}**`)
        .addFields(
          { name: 'ศิลปิน', value: track.author || 'ไม่ทราบ', inline: true },
          { name: 'ผู้ขอ', value: track.requestedBy.username || 'ไม่ทราบ', inline: true },
          { name: 'ความยาว', value: `${Math.floor(track.duration / 1000)}s`, inline: true },
          { name: 'ความก้าวหน้า', value: progress, inline: false }
        )
        .setThumbnail(track.thumbnail)
        .setFooter({ text: `คิว: ${queue.tracks.length} เพลง` })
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
