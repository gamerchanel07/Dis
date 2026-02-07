const { SlashCommandBuilder } = require('discord.js');
const config = require('../../config');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('ping')
    .setDescription('ตรวจสอบการเชื่อมต่อบอท')
    .setNameLocalization('th', 'พิง')
    .setDescriptionLocalization('th', 'ตรวจสอบการเชื่อมต่อบอท'),
  
  async execute(interaction) {
    const sent = await interaction.reply({
      content: 'กำลังส่ง Pong...',
      fetchReply: true
    });
    
    const latency = sent.createdTimestamp - interaction.createdTimestamp;
    const apiLatency = interaction.client.ws.ping;
    
    await interaction.editReply({
      content: `
🏓 **Pong!**
• Bot Latency: ${latency}ms
• API Latency: ${apiLatency}ms
      `.trim()
    });
  }
};
