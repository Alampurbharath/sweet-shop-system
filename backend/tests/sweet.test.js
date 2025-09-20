
const request = require('supertest');
const app = require('../src/server');
const db = require('../src/utils/db');

let token = '';

beforeAll(async () => {
  await db.sync({ force: true });
  await request(app).post('/api/auth/register').send({ name: 'Admin', email: 'admin@example.com', password: 'adminpass', role: 'admin' });
  const res = await request(app).post('/api/auth/login').send({ email: 'admin@example.com', password: 'adminpass' });
  token = res.body.token;
});

afterAll(async () => {
  await db.close();
});

test('add and purchase sweet', async () => {
  const add = await request(app).post('/api/sweets').set('Authorization', `Bearer ${token}`).send({ name: 'Gulab Jamun', category: 'Indian', price: 10, quantity: 5 });
  expect(add.statusCode).toBe(201);
  const get = await request(app).get('/api/sweets');
  expect(get.statusCode).toBe(200);
  const id = add.body.id;
  const purchase = await request(app).post(`/api/sweets/${id}/purchase`).set('Authorization', `Bearer ${token}`);
  expect(purchase.statusCode).toBe(200);
  expect(purchase.body.quantity).toBe(4);
});
