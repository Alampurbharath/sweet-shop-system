
const request = require('supertest');
const app = require('../src/server');
const db = require('../src/utils/db');
const User = require('../src/models/User');

beforeAll(async () => {
  await db.sync({ force: true });
});

afterAll(async () => {
  await db.close();
});

test('register and login', async () => {
  const reg = await request(app).post('/api/auth/register').send({ name: 'Admin', email: 'admin@example.com', password: 'adminpass', role: 'admin' });
  expect(reg.statusCode).toBe(201);
  const login = await request(app).post('/api/auth/login').send({ email: 'admin@example.com', password: 'adminpass' });
  expect(login.statusCode).toBe(200);
  expect(login.body).toHaveProperty('token');
});
