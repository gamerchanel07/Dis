// 📝 Template สำหรับ Events

/**
 * Event Template
 * 
 * วิธีใช้:
 * 1. สร้างไฟล์ใน src/events/[event-name].js
 * 2. ใส่โค้ดต่อไปนี้
 * 3. บอทจะโหลด event นี้โดยอัตโนมัติ
 */

module.exports = {
  name: 'eventName',        // ชื่อ event ที่ใช้ฟัง
  once: false,              // true = เกิดเพียงครั้งเดียว, false = เกิดทุกครั้ง
  
  async execute(...args) {
    // แก้ไขตรงนี้
    console.log('Event triggered!');
  }
};

/**
 * 🎯 Popular Events:
 * 
 * - ready: บอทพร้อม (once: true)
 * - messageCreate: ได้ข้อความใหม่
 * - interactionCreate: ได้ interaction (Slash Command)
 * - guildMemberAdd: สมาชิกเข้าร่วม
 * - guildMemberRemove: สมาชิกออกไป
 * - guildBanAdd: สมาชิกถูกแบน
 * - error: เกิดข้อผิดพลาด
 * - warn: คำเตือน
 * - commandError: คำสั่งเกิดข้อผิดพลาด
 */

/**
 * 📋 ตัวอย่าง Events:
 * 
 * // Event: messageCreate
 * module.exports = {
 *   name: 'messageCreate',
 *   async execute(message) {
 *     if (message.author.bot) return;
 *     console.log(`Message from ${message.author.tag}: ${message.content}`);
 *   }
 * };
 * 
 * // Event: ready
 * module.exports = {
 *   name: 'ready',
 *   once: true,
 *   async execute(client) {
 *     console.log(`Logged in as ${client.user.tag}`);
 *   }
 * };
 * 
 * // Event: guildMemberAdd
 * module.exports = {
 *   name: 'guildMemberAdd',
 *   async execute(member) {
 *     console.log(`${member.user.tag} joined the server`);
 *   }
 * };
 */
