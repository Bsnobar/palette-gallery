process.env.LOG_LEVEL = 'silent'; 

const { test } = require('node:test');
const assert = require('node:assert');
const request = require('supertest');
const app = require('../src/server');

test('GET /health returns status ok', async () => {
  const res = await request(app).get('/health');
  assert.strictEqual(res.status, 200);
  assert.strictEqual(res.body.status, 'ok');
});

test('GET /api/palette returns 5 hex colors', async () => {
  const res = await request(app).get('/api/palette?mood=sunset');
  assert.strictEqual(res.status, 200);
  assert.strictEqual(res.body.colors.length, 5);
  for (const c of res.body.colors) assert.match(c, /^#[0-9A-F]{6}$/);
});

test('GET /api/palette rejects an unknown mood', async () => {
  const res = await request(app).get('/api/palette?mood=banana');
  assert.strictEqual(res.status, 400);
});