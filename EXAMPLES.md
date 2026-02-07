// ตัวอย่างการใช้งาน Logger
const logger = require('./utils/logger');

// แสดงข้อมูล
logger.info('นี่คือข้อมูล');

// แสดงสำเร็จ
logger.success('ปฏิบัติการสำเร็จ');

// แสดงเตือน
logger.warn('ให้ความสำคัญ');

// แสดงข้อผิดพลาด
logger.error('เกิดข้อผิดพลาด', new Error('ข้อมูลข้อผิดพลาด'));

// แสดง Debug (เฉพาะเมื่อ DEBUG=true)
logger.debug('ข้อมูลสำหรับการแก้ไขจุดบกพร่อง');
