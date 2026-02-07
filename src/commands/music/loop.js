const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const config = require('../../config');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('loop')
    .setDescription('เล่นซ้ำเพลง')
    .addStringOption(option =>
      option
        .setName('mode')
        .setDescription('โหมดเล่นซ้ำ')
        .setRequired(true)
        .addChoices(
          { name: 'Off', value: 'off' },
          { name: 'Track', value: 'track' },
          { name: 'Queue', value: 'queue' }
        )
    ),
  
  
  async execute(interaction) {
    try {
      const { player } = interaction.client;
      const queue = player.getQueue(interaction.guild);
      const mode = interaction.options.getString('mode');
      
      if (!queue || !queue.isPlaying()) {
        return await interaction.reply({
          content: '❌ ไม่มีเพลงที่เล่นอยู่'
        });
      }
      
      // Map modes to queue repeat
      const modeMap = {
        'off': 0,      // RepeatMode.OFF
        'track': 1,    // RepeatMode.TRACK
        'queue': 2     // RepeatMode.QUEUE
      };
      
      queue.setRepeatMode(modeMap[mode]);
      
      const modeDescriptions = {
        'off': '❌ ปิด',
        'track': '🔁 เล่นซ้ำเพลงเดียว',
        'queue': '🔂 เล่นซ้ำคิวทั้งหมด'
      };
      
      const embed = new EmbedBuilder()
        .setColor(config.colors.primary)
        .setTitle('🔁 โหมดเล่นซ้ำ')
        .setDescription(`เล่นซ้ำเป็น: ${modeDescriptions[mode]}`)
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
