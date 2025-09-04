const request = require('supertest');
const { app } = require('./setup');

describe('auth routes', () => {
  it('registers a user and logs in to get a JWT', async () => {
    const email = 'user@example.com';
    const password = 'password123';
    await request(app)
      .post('/auth/register')
      .send({ name: 'User', email, password })
      .expect(201);

    const res = await request(app)
      .post('/auth/login')
      .send({ email, password })
      .expect(200);

    expect(res.body).toHaveProperty('token');
    expect(typeof res.body.token).toBe('string');
    expect(res.body.token.split('.').length).toBe(3); // JWT structure
  });
});


