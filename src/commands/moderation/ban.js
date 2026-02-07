const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require('discord.js');
const config = require('../../config');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('ban')
    .setDescription('แบนสมาชิกออกจากเซิร์ฟเวอร์')
    .addUserOption(option =>
      option
        .setName('user')
        .setDescription('ผู้ใช้ที่ต้องการแบน')
        .setRequired(true)
    )
    .addStringOption(option =>
      option
        .setName('reason')
        .setDescription('เหตุผล')
        .setRequired(false)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers),
  
  async execute(interaction) {
    const user = interaction.options.getUser('user');
    const reason = interaction.options.getString('reason') || 'ไม่ระบุเหตุผล';
    
    try {
      await interaction.guild.members.ban(user, { reason });
      
      const embed = new EmbedBuilder()
        .setColor(config.colors.success)
        .setTitle('✅ แบนสมาชิกสำเร็จ')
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
