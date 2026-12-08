const pino = require('pino');

module.exports = pino({
  level: process.env.LOG_LEVEL || 'info',
  base: {
    service: 'palette-gallery',
    student_id: process.env.STUDENT_ID || '20232022836', 
  },
  timestamp: pino.stdTimeFunctions.isoTime,
});