const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const config = require('../../config');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('template')
    .setDescription('นี่คือ template สำหรับคำสั่งใหม่')
    // เพิ่ม options ตรงนี้
    // .addStringOption(option =>
    //   option
    //     .setName('option_name')
    //     .setDescription('คำอธิบาย option')
    //     .setRequired(false)
    // ),
  
  async execute(interaction) {
    try {
      // Defer reply ถ้าจำเป็น
      // await interaction.deferReply();
      
      // เขียนตรรมชาติของคำสั่ง
      const embed = new EmbedBuilder()
        .setColor(config.colors.primary)
        .setTitle('หัวข้อ')
        .setDescription('คำอธิบาย')
        .setTimestamp();
      
      // ส่งตอบกลับ
      await interaction.reply({ embeds: [embed] });
    } catch (error) {
      console.error(error);
      
      // ส่งข้อมูลข้อผิดพลาด
      await interaction.reply({
        content: `❌ เกิดข้อผิดพลาด: ${error.message}`,
        ephemeral: true
      });
    }
  }
};

/**
 * 💡 Tips:
 * 
 * 1. SlashCommandBuilder options:
 *    - setName('name') - ชื่อคำสั่ง
 *    - setDescription('desc') - คำอธิบาย
 *    - addStringOption() - ตัวเลือกข้อความ
 *    - addIntegerOption() - ตัวเลือกตัวเลข
 *    - addUserOption() - ตัวเลือกผู้ใช้
 *    - addChannelOption() - ตัวเลือกช่อง
 *    - addBooleanOption() - ตัวเลือก true/false
 * 
 * 2. Interaction methods:
 *    - interaction.reply() - ตอบกลับ
 *    - interaction.deferReply() - ระบุการหน่วงเวลา
 *    - interaction.editReply() - แก้ไข reply
 *    - interaction.deleteReply() - ลบ reply
 * 
 * 3. EmbedBuilder fields:
 *    - setColor() - สี
 *    - setTitle() - หัวข้อ
 *    - setDescription() - คำอธิบาย
 *    - addFields() - เพิ่มฟิลด์
 *    - setThumbnail() - ภาพขนาดเล็ก
 *    - setImage() - ภาพใหญ่
 *    - setFooter() - ท้ายข้อมูล
 *    - setTimestamp() - เวลา
 * 
 * 4. Getting options:
 *    - interaction.options.getString('name')
 *    - interaction.options.getInteger('name')
 *    - interaction.options.getUser('name')
 *    - interaction.options.getChannel('name')
 *    - interaction.options.getBoolean('name')
 */
