const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('purge')
    .setDescription('ลบข้อความจำนวนหนึ่ง')
    .addIntegerOption(option =>
      option
        .setName('amount')
        .setDescription('จำนวนข้อความที่ต้องการลบ')
        .setRequired(true)
        .setMinValue(1)
        .setMaxValue(100)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages),
  
  async execute(interaction) {
    const amount = interaction.options.getInteger('amount');
    
    try {
      await interaction.channel.bulkDelete(amount);
      
      await interaction.reply({
        content: `✅ ลบข้อความ ${amount} ข้อความสำเร็จ`,
        ephemeral: true
      });
      
      // ลบข้อความ reply หลังจาก 5 วินาที
      setTimeout(() => {
        interaction.deleteReply().catch(() => {});
      }, 5000);
    } catch (error) {
      await interaction.reply({
        content: `❌ เกิดข้อผิดพลาด: ${error.message}`,
        ephemeral: true
      });
    }
  }
};
