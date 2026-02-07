const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const config = require('../../config');
const logger = require('../../utils/logger');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('play')
    .setDescription('เล่นเพลงจาก YouTube')
    .addStringOption(option =>
      option
        .setName('query')
        .setDescription('ชื่อเพลงหรือ URL')
        .setRequired(true)
    )
    .addBooleanOption(option =>
      option
        .setName('skip_current')
        .setDescription('ข้ามเพลงปัจจุบัน')
        .setRequired(false)
    ),
  
  async execute(interaction) {
    const query = interaction.options.getString('query');
    const skipCurrent = interaction.options.getBoolean('skip_current') || false;
    const member = interaction.guild.members.cache.get(interaction.user.id);
    
    // ตรวจสอบว่าผู้ใช้อยู่ในช่องเสียง
    if (!member.voice.channel) {
      return await interaction.reply({
        content: '❌ คุณต้องอยู่ในช่องเสียงก่อน',
        ephemeral: true
      });
    }
    
    // Defer reply with error handling
    try {
      await interaction.deferReply();
    } catch (deferError) {
      logger.warn(`Defer reply failed: ${deferError.message}`);
      try {
        if (!interaction.replied) {
          await interaction.reply({
            content: '⏳ กำลังประมวลผล...',
            ephemeral: true
          });
        }
      } catch (e) {
        logger.error(`Could not reply to interaction: ${e.message}`);
        return;
      }
    }
    
    try {
      const { player } = interaction.client;
      
      // ค้นหาเพลง
      const result = await player.search(query, {
        requestedBy: interaction.user
      });
      
      if (!result?.tracks?.length) {
        return await interaction.editReply({
          content: '❌ ไม่พบเพลงที่ค้นหา'
        }).catch(() => {
          // If editReply fails, try regular reply
          interaction.reply({
            content: '❌ ไม่พบเพลงที่ค้นหา',
            ephemeral: true
          });
        });
      }
      
      const track = result.tracks[0];
      let queue = player.getQueue(interaction.guild);
      
      // สร้าง queue ถ้ายังไม่มี
      if (!queue) {
        queue = await player.queues.create(interaction.guild, {
          metadata: interaction.channel
        });
      }
      
      // เชื่อมต่อกับช่องเสียง
      if (!queue.connection) {
        await queue.connect(member.voice.channel);
      }
      
      // เพิ่มเพลง
      queue.addTrack(track);
      
      // เล่นถ้ายังไม่ได้เล่น
      if (!queue.playing) {
        await queue.play();
      }
      
      // ส่งตอบกลับ
      const embed = new EmbedBuilder()
        .setColor(config.colors.success)
        .setTitle('🎵 เพลงถูกเพิ่มแล้ว')
        .addFields(
          { name: 'เพลง', value: track.title, inline: false },
          { name: 'ศิลปิน', value: track.author || 'ไม่ทราบ', inline: true },
          { name: 'ความยาว', value: `${Math.floor(track.duration / 1000)}s`, inline: true }
        )
        .setThumbnail(track.thumbnail)
        .setTimestamp();
      
      await interaction.editReply({ embeds: [embed] }).catch((err) => {
        logger.error(`Failed to edit reply: ${err.message}`);
      });
      
    } catch (error) {
      logger.error(`Play command error: ${error.message}`);
      try {
        await interaction.editReply({
          content: `❌ เกิดข้อผิดพลาด: ${error.message}`
        }).catch(() => {
          try {
            if (!interaction.replied) {
              interaction.reply({
                content: `❌ เกิดข้อผิดพลาด: ${error.message}`,
                ephemeral: true
              });
            }
          } catch (e) {
            logger.error(`Could not send error message: ${e.message}`);
          }
        });
      } catch (e) {
        logger.error(`Error handling failed: ${e.message}`);
      }
    }
  }
};
