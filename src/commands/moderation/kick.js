const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require('discord.js');
const config = require('../../config');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('kick')
    .setDescription('ไล่ออกสมาชิกจากเซิร์ฟเวอร์')
    .addUserOption(option =>
      option
        .setName('user')
        .setDescription('ผู้ใช้ที่ต้องการไล่ออก')
        .setRequired(true)
    )
    .addStringOption(option =>
      option
        .setName('reason')
        .setDescription('เหตุผล')
        .setRequired(false)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.KickMembers),
  
  async execute(interaction) {
    const user = interaction.options.getUser('user');
    const reason = interaction.options.getString('reason') || 'ไม่ระบุเหตุผล';
    const member = await interaction.guild.members.fetch(user.id);
    
    try {
      await member.kick(reason);
      
      const embed = new EmbedBuilder()
        .setColor(config.colors.success)
        .setTitle('✅ ไล่ออกสมาชิกสำเร็จ')
        .addFields(
          { name: 'ผู้ใช้', value: user.username, inline: true },
          { name: 'เหตุผล', value: reason, inline: true }
        )
        .setTimestamp();
      
      await interaction.reply({ embeds: [embed] });
    } catch (error) {
      await interaction.reply({
        content: `❌ เกิดข้อผิดพลาด: ${error.message}`,
        ephemeral: true
      });
    }
  }
};
