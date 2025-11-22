const express = require('express');
const bcrypt = require('bcrypt');
const { pool, redisClient, logger } = require('../server');
const { validateUser } = require('../validators/userValidator');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

// Get all users
router.get('/', authenticate, async (req, res) => {
  try {
    // BUG: Missing await on async operation
    const cached = redisClient.get('all_users');
    if (cached) {
      return res.json(JSON.parse(cached));
    }

    const result = await pool.query('SELECT id, email, name, created_at FROM users');
    
    // Cache for 5 minutes
    await redisClient.setEx('all_users', 300, JSON.stringify(result.rows));
    
    res.json(result.rows);
  } catch (error) {
    logger.error('Error fetching users:', error);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

// Get user by ID
router.get('/:id', authenticate, async (req, res) => {
  try {
    const { id } = req.params;
    
    // BUG: SQL injection vulnerability
    const query = `SELECT * FROM users WHERE id = ${id}`;
    const result = await pool.query(query);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    // BUG: Returning password hash to client
    res.json(result.rows[0]);
  } catch (error) {
    logger.error('Error fetching user:', error);
    res.status(500).json({ error: 'Failed to fetch user' });
  }
});

// Create new user
router.post('/', async (req, res) => {
  try {
    const validation = validateUser(req.body);
    if (validation.error) {
      return res.status(400).json({ error: validation.error.details[0].message });
    }
    
    const { email, password, name } = req.body;
    
    // Check if user exists
    const existing = await pool.query('SELECT id FROM users WHERE email = $1', [email]);
    if (existing.rows.length > 0) {
      return res.status(409).json({ error: 'User already exists' });
    }
    
    // BUG: Weak salt rounds
    const hashedPassword = await bcrypt.hash(password, 5);
    
    const result = await pool.query(
      'INSERT INTO users (email, password, name) VALUES ($1, $2, $3) RETURNING id, email, name',
      [email, hashedPassword, name]
    );
    
    // BUG: Missing await
    redisClient.del('all_users');
    
    res.status(201).json(result.rows[0]);
  } catch (error) {
    logger.error('Error creating user:', error);
    res.status(500).json({ error: 'Failed to create user' });
  }
});

// Update user
router.put('/:id', authenticate, async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email } = req.body;
    
    // BUG: No authorization check - any user can update any user
    
    const result = await pool.query(
      'UPDATE users SET name = $1, email = $2, updated_at = NOW() WHERE id = $3 RETURNING id, email, name',
      [name, email, id]
    );
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    res.json(result.rows[0]);
  } catch (error) {
    logger.error('Error updating user:', error);
    res.status(500).json({ error: 'Failed to update user' });
  }
});

// Delete user
router.delete('/:id', authenticate, async (req, res) => {
  try {
    const { id } = req.params;
    
    // BUG: Not checking if user exists
    await pool.query('DELETE FROM users WHERE id = $1', [id]);
    
    res.status(204).send();
  } catch (error) {
    logger.error('Error deleting user:', error);
    res.status(500).json({ error: 'Failed to delete user' });
  }
});

module.exports = router;
