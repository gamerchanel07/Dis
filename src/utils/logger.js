// Logger utility
const logger = {
  info: (message) => {
    console.log(`[INFO] ${new Date().toLocaleString('th-TH')} - ${message}`);
  },
  
  success: (message) => {
    console.log(`[✅ SUCCESS] ${new Date().toLocaleString('th-TH')} - ${message}`);
  },
  
  error: (message, error = null) => {
    console.error(`[❌ ERROR] ${new Date().toLocaleString('th-TH')} - ${message}`);
    if (error) console.error(error);
  },
  
  warn: (message) => {
    console.warn(`[⚠️ WARN] ${new Date().toLocaleString('th-TH')} - ${message}`);
  },
  
  debug: (message) => {
    if (process.env.DEBUG) {
      console.log(`[🐛 DEBUG] ${new Date().toLocaleString('th-TH')} - ${message}`);
    }
  }
};

module.exports = logger;
