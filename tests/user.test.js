const request = require('supertest');
const { app } = require('../src/server');
const jwt = require('jsonwebtoken');

describe('User Service Tests', () => {
  let authToken;
  
  beforeAll(() => {
    authToken = jwt.sign(
      { id: 1, email: 'test@example.com' },
      process.env.JWT_SECRET || 'secret123'
    );
  });
  
  describe('GET /health', () => {
    it('should return healthy status', async () => {
      const res = await request(app)
        .get('/health')
        .expect(200);
      
      expect(res.body).toEqual({ status: 'healthy' });
    });
  });
  
  describe('POST /api/users', () => {
    it('should create a new user', async () => {
      const newUser = {
        email: 'newuser@example.com',
        password: 'password123',
        name: 'Test User'
      };
      
      const res = await request(app)
        .post('/api/users')
        .send(newUser)
        .expect(201);
      
      expect(res.body).toHaveProperty('id');
      expect(res.body.email).toBe(newUser.email);
      expect(res.body).not.toHaveProperty('password');
    });
    
    it('should reject weak passwords', async () => {
      const newUser = {
        email: 'weak@example.com',
        password: '123',
        name: 'Test User'
      };
      
      await request(app)
        .post('/api/users')
        .send(newUser)
        .expect(400);
    });
  });
  
  describe('GET /api/users', () => {
    it('should require authentication', async () => {
      await request(app)
        .get('/api/users')
        .expect(401);
    });
    
    it('should return users when authenticated', async () => {
      const res = await request(app)
        .get('/api/users')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);
      
      expect(Array.isArray(res.body)).toBe(true);
    });
  });
  
  describe('Security Tests', () => {
    it('should not reveal user existence on login', async () => {
      const res1 = await request(app)
        .post('/api/auth/login')
        .send({ email: 'nonexistent@example.com', password: 'wrong' });
      
      const res2 = await request(app)
        .post('/api/auth/login')
        .send({ email: 'existing@example.com', password: 'wrong' });
      
      expect(res1.body.error).toBe(res2.body.error);
    });
    
    it('should not return password in login response', async () => {
      const res = await request(app)
        .post('/api/auth/login')
        .send({ email: 'test@example.com', password: 'password123' });
      
      if (res.status === 200) {
        expect(res.body.user).not.toHaveProperty('password');
      }
    });
  });
});
