/**
 * Smoke tests for auth routes.
 *
 * Run with:  npm test
 * (Point DB_NAME to a test DB first; migrations must have run.)
 */

const request = require('supertest');
const app = require('../src/app');
const { sequelize, User } = require('../src/models');

const testUser = {
  name: 'Jest Tester',
  email: `jest.${Date.now()}@example.com`,
  password: 'StrongPass@123',
  role: 'customer',
};

let tokens = {};

beforeAll(async () => {
  await sequelize.authenticate();
});

afterAll(async () => {
  await User.destroy({ where: { email: testUser.email } });
  await sequelize.close();
});

describe('POST /api/v1/auth/signup', () => {
  it('creates a new user and returns tokens', async () => {
    const res = await request(app)
      .post('/api/v1/auth/signup')
      .send(testUser)
      .expect(201);

    expect(res.body.success).toBe(true);
    expect(res.body.data.user.email).toBe(testUser.email);
    expect(res.body.data.accessToken).toBeDefined();
    tokens = res.body.data;
  });

  it('rejects duplicate email', async () => {
    await request(app).post('/api/v1/auth/signup').send(testUser).expect(409);
  });
});

describe('POST /api/v1/auth/login', () => {
  it('logs in with correct password', async () => {
    const res = await request(app)
      .post('/api/v1/auth/login')
      .send({ email: testUser.email, password: testUser.password })
      .expect(200);

    expect(res.body.data.accessToken).toBeDefined();
  });

  it('rejects wrong password', async () => {
    await request(app)
      .post('/api/v1/auth/login')
      .send({ email: testUser.email, password: 'WrongPass123!' })
      .expect(401);
  });
});

describe('GET /api/v1/auth/me', () => {
  it('returns the current user with a valid token', async () => {
    const res = await request(app)
      .get('/api/v1/auth/me')
      .set('Authorization', `Bearer ${tokens.accessToken}`)
      .expect(200);

    expect(res.body.data.user.email).toBe(testUser.email);
  });

  it('rejects without a token', async () => {
    await request(app).get('/api/v1/auth/me').expect(401);
  });
});
