import { after, before, beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';
import mongoose from 'mongoose';
import request from 'supertest';
import { MongoMemoryServer } from 'mongodb-memory-server';

process.env.NODE_ENV = 'test';
process.env.CLIENT_URL = 'http://localhost:5173';

let mongoServer;
let app;
let Contact;

before(async () => {
  mongoServer = await MongoMemoryServer.create();
  await mongoose.connect(mongoServer.getUri(), { dbName: 'portfolio-test' });
  ({ default: app } = await import('../app.js'));
  ({ default: Contact } = await import('../models/Contact.js'));
});

after(async () => {
  await mongoose.disconnect();
  if (mongoServer) await mongoServer.stop();
});

beforeEach(async () => {
  await Contact.deleteMany({});
});

const validPayload = {
  name: 'Recruiter Test',
  email: 'Recruiter@Example.com',
  subject: 'Internship opportunity',
  message: 'Hello Rajvir, I would love to discuss a full-stack internship opportunity with you.',
};

test('GET /api/health reports a running API and database connection', async () => {
  const res = await request(app).get('/api/health');
  assert.equal(res.status, 200);
  assert.equal(res.body.success, true);
  assert.equal(res.body.data.status, 'ok');
  assert.equal(res.body.data.database, 'connected');
});

test('POST /api/contact stores a valid, sanitized message in MongoDB', async () => {
  const res = await request(app).post('/api/contact').send({
    ...validPayload,
    name: '  Recruiter <b>Test</b>  ',
    message: '<script>alert("xss")</script> Hello Rajvir, I would love to discuss an internship opportunity.\n\nLooking forward to hearing from you.',
  });

  assert.equal(res.status, 201);
  assert.equal(res.body.success, true);
  assert.match(res.body.message, /Thank you, Recruiter Test/);
  assert.ok(res.body.data.id);
  assert.ok(res.body.data.receivedAt);

  const saved = await Contact.findById(res.body.data.id).lean();
  assert.ok(saved, 'contact document should exist');
  assert.equal(saved.name, 'Recruiter Test');
  assert.equal(saved.email, 'recruiter@example.com');
  assert.equal(saved.subject, 'Internship opportunity');
  assert.ok(!saved.message.includes('<script>'), 'script tags must be stripped');
  assert.ok(saved.message.includes('Hello Rajvir'));
  assert.equal(saved.status, 'new');
  assert.equal(saved.meta.source, 'portfolio-contact-form');
});

test('POST /api/contact returns 422 with field errors for invalid input', async () => {
  const res = await request(app).post('/api/contact').send({
    name: 'A',
    email: 'not-an-email',
    subject: '',
    message: 'short',
  });

  assert.equal(res.status, 422);
  assert.equal(res.body.success, false);
  const fields = res.body.errors.map((error) => error.field).sort();
  assert.deepEqual(fields, ['email', 'message', 'name', 'subject']);

  const count = await Contact.countDocuments();
  assert.equal(count, 0, 'invalid submission must not be stored');
});

test('POST /api/contact rejects missing fields without storing anything', async () => {
  const res = await request(app).post('/api/contact').send({});
  assert.equal(res.status, 422);
  assert.equal(res.body.success, false);
  assert.equal(res.body.errors.length, 4);
  assert.equal(await Contact.countDocuments(), 0);
});

test('POST /api/contact enforces maximum lengths', async () => {
  const res = await request(app)
    .post('/api/contact')
    .send({
      ...validPayload,
      subject: 'x'.repeat(121),
      message: 'y'.repeat(2001),
    });

  assert.equal(res.status, 422);
  const fields = res.body.errors.map((error) => error.field).sort();
  assert.deepEqual(fields, ['message', 'subject']);
});

test('POST /api/contact rejects malformed JSON with a clean 400 response', async () => {
  const res = await request(app)
    .post('/api/contact')
    .set('Content-Type', 'application/json')
    .send('{"name": "broken"');

  assert.equal(res.status, 400);
  assert.equal(res.body.success, false);
  assert.equal(res.body.message, 'Invalid JSON payload.');
});

test('POST /api/contact rejects oversized payloads with 413', async () => {
  const res = await request(app)
    .post('/api/contact')
    .send({ ...validPayload, padding: 'x'.repeat(20000) });

  assert.equal(res.status, 413);
  assert.equal(res.body.success, false);
});

test('unknown API routes return a JSON 404 instead of HTML', async () => {
  const res = await request(app).get('/api/does-not-exist');
  assert.equal(res.status, 404);
  assert.equal(res.body.success, false);
  assert.match(res.body.message, /Route not found/);
});

test('CORS allows configured origins and omits headers for unknown origins', async () => {
  const allowed = await request(app)
    .get('/api/health')
    .set('Origin', 'http://localhost:5173');
  assert.equal(allowed.headers['access-control-allow-origin'], 'http://localhost:5173');

  const blocked = await request(app)
    .get('/api/health')
    .set('Origin', 'https://untrusted.example.com');
  assert.equal(blocked.headers['access-control-allow-origin'], undefined);
});
