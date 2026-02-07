const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const config = require('../../config');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('queue')
    .setDescription('ดูรายการเพลงทั้งหมด')
    .addIntegerOption(option =>
      option
        .setName('page')
        .setDescription('หน้า (ค่าเริ่มต้น: 1)')
        .setRequired(false)
        .setMinValue(1)
    ),
  
  
  async execute(interaction) {
    try {
      const { player } = interaction.client;
      const queue = player.getQueue(interaction.guild);
      
      if (!queue || !queue.isPlaying()) {
        return await interaction.reply({
          content: '❌ ไม่มีเพลงในคิว'
        });
      }
      
      const page = interaction.options.getInteger('page') || 1;
      const pageSize = 10;
      const tracks = queue.tracks;
      
      if (tracks.length === 0) {
        return await interaction.reply({
          content: '❌ ไม่มีเพลงในคิว'
        });
      }
      
      const totalPages = Math.ceil(tracks.length / pageSize);
      const startIdx = (page - 1) * pageSize;
      const endIdx = startIdx + pageSize;
      const pageTrack = tracks.slice(startIdx, endIdx);
      
      let description = `**🎵 เพลงปัจจุบัน:**\n`;
      description += `${queue.current.title} (${Math.floor(queue.current.duration / 1000)}s)\n\n`;
      description += `**📋 คิวเพลง (หน้า ${page}/${totalPages}):**\n`;
      
      pageTrack.forEach((track, idx) => {
        const trackNumber = startIdx + idx + 1;
        description += `${trackNumber}. ${track.title} - ${Math.floor(track.duration / 1000)}s\n`;
      });
      
      const embed = new EmbedBuilder()
        .setColor(config.colors.primary)
        .setTitle('🎵 รายการเพลง')
        .setDescription(description)
        .setFooter({ text: `รวม ${tracks.length} เพลง • หน้า ${page}/${totalPages}` })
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
