const request = require('supertest');
const { app } = require('./setup');

async function authToken() {
  const email = 't@example.com';
  const password = 'secret123';
  await request(app).post('/auth/register').send({ name: 'Tester', email, password });
  const loginRes = await request(app).post('/auth/login').send({ email, password });
  return loginRes.body.token;
}

describe('expenses validation', () => {
  it('returns 401 when missing bearer token', async () => {
    await request(app).get('/api/expenses').expect(401);
  });

  it('returns 400 when creating expense without amount', async () => {
    const token = await authToken();
    const res = await request(app)
      .post('/api/expenses')
      .set('Authorization', `Bearer ${token}`)
      .send({ description: 'No amount', category: 'Misc', type: 'expense' })
      .expect(400);
    expect(Array.isArray(res.body.errors)).toBe(true);
  });
});

describe('expenses CRUD', () => {
  it('creates, fetches, updates, and deletes an expense', async () => {
    const token = await authToken();
    const createRes = await request(app)
      .post('/api/expenses')
      .set('Authorization', `Bearer ${token}`)
      .send({ description: 'Coffee', amount: 3.5, category: 'Food', type: 'expense' })
      .expect(201);
    const id = createRes.body._id;

    const listRes = await request(app)
      .get('/api/expenses')
      .set('Authorization', `Bearer ${token}`)
      .expect(200);
    expect(listRes.body.find(e => e._id === id)).toBeTruthy();

    const updateRes = await request(app)
      .put(`/api/expenses/${id}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ amount: 4.0 })
      .expect(200);
    expect(updateRes.body.amount).toBe(4);

    await request(app)
      .delete(`/api/expenses/${id}`)
      .set('Authorization', `Bearer ${token}`)
      .expect(204);
  });
});


