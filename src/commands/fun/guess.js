const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('guess')
    .setDescription('เดาตัวเลขระหว่าง 1 ถึง 100'),
  
  async execute(interaction) {
    const secretNumber = Math.floor(Math.random() * 100) + 1;
    let attempts = 0;
    const maxAttempts = 5;
    
    await interaction.reply({
      content: `🎯 เดาตัวเลขระหว่าง 1 ถึง 100 (คุณมี ${maxAttempts} ครั้ง)`
    });
    
    const filter = m => m.author.id === interaction.user.id;
    const collector = interaction.channel.createMessageCollector({ filter, time: 30000 });
    
    collector.on('collect', async (msg) => {
      attempts++;
      const guess = parseInt(msg.content);
      
      if (isNaN(guess)) {
        return msg.reply('❌ กรุณากรอกตัวเลขที่ถูกต้อง');
      }
      
      if (guess === secretNumber) {
        msg.reply(`🎉 ถูกต้องแล้ว! ตัวเลขคือ ${secretNumber} (พยายาม ${attempts} ครั้ง)`);
        collector.stop();
      } else if (guess < secretNumber) {
        msg.reply(`📈 ตัวเลขใหญ่กว่านี้ (พยายาม ${attempts}/${maxAttempts})`);
      } else {
        msg.reply(`📉 ตัวเลขเล็กกว่านี้ (พยายาม ${attempts}/${maxAttempts})`);
      }
      
      if (attempts >= maxAttempts) {
        msg.reply(`❌ หมดครั้งแล้ว! ตัวเลขคือ ${secretNumber}`);
        collector.stop();
      }
    });
    
    collector.on('end', () => {
      // เกมจบ
    });
  }
};
