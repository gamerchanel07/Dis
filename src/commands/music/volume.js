const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const config = require('../../config');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('volume')
    .setDescription('ปรับระดับเสียง')
    .addIntegerOption(option =>
      option
        .setName('level')
        .setDescription('ระดับเสียง (0-100)')
        .setRequired(true)
        .setMinValue(0)
        .setMaxValue(100)
    ),
  
  
  async execute(interaction) {
    try {
      const { player } = interaction.client;
      const queue = player.getQueue(interaction.guild);
      const level = interaction.options.getInteger('level');
      
      if (!queue || !queue.isPlaying()) {
        return await interaction.reply({
          content: '❌ ไม่มีเพลงที่เล่นอยู่'
        });
      }
      
      queue.node.setVolume(level);
      
      // สร้างแถบเสียง
      const volumeBar = this.createVolumeBar(level);
      
      const embed = new EmbedBuilder()
        .setColor(config.colors.primary)
        .setTitle('🔊 ปรับระดับเสียง')
        .addFields(
          { name: 'ระดับเสียง', value: `${level}%`, inline: true },
          { name: 'แถบเสียง', value: volumeBar, inline: false }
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
  },
  
  createVolumeBar(level) {
    const segments = 20;
    const filled = Math.round((level / 100) * segments);
    const empty = segments - filled;
    
    const bar = '█'.repeat(filled) + '░'.repeat(empty);
    return `\`${bar}\` ${level}%`;
  }
};
