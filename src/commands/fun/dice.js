const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('dice')
    .setDescription('หมุนลูกเต๋า')
    .addIntegerOption(option =>
      option
        .setName('sides')
        .setDescription('จำนวนด้านของลูกเต๋า (ค่าเริ่มต้น: 6)')
        .setRequired(false)
        .setMinValue(2)
        .setMaxValue(1000)
    ),
  
  async execute(interaction) {
    const sides = interaction.options.getInteger('sides') || 6;
    const result = Math.floor(Math.random() * sides) + 1;
    
    await interaction.reply({
      content: `🎲 คุณหมุนลูกเต๋า${sides}ด้านและได้: **${result}**`
    });
  }
};
