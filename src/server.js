const express = require('express');
const path = require('path');
const logger = require('./logger');
const { getPalette, MOOD_NAMES } = require('./palettes');

const app = express();

// Log every request. The level depends on the status code.
app.use((req, res, next) => {
  const start = process.hrtime.bigint();
  res.on('finish', () => {
    const ms = Number(process.hrtime.bigint() - start) / 1e6;
    const level = res.statusCode >= 500 ? 'error' : res.statusCode >= 400 ? 'warn' : 'info';
    logger[level](
      { method: req.method, path: req.path, status: res.statusCode, duration_ms: Math.round(ms * 10) / 10 },
      'request completed'
    );
  });
  next();
});

app.use(express.static(path.join(__dirname, '..', 'public')));

app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    uptime: Math.round(process.uptime()),
    student_id: process.env.STUDENT_ID || '20232022836',
  });
});

app.get('/api/palette', (req, res) => {
  const mood = String(req.query.mood || '').toLowerCase();
  const colors = getPalette(mood);
  if (!colors) {
    logger.warn({ mood }, 'invalid mood requested');
    return res.status(400).json({ error: 'unknown mood', allowed: MOOD_NAMES });
  }
  logger.info({ mood, colors }, 'palette generated');
  res.json({ mood, colors });
});

// Last-resort error handler
app.use((err, req, res, next) => {
  logger.error({ err: err.message }, 'unhandled error');
  res.status(500).json({ error: 'internal error' });
});

// Only listen when run directly, so tests can import the app without opening a port.
if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => logger.info({ port }, 'server started'));
}

module.exports = app;