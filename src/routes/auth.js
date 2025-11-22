const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { pool, logger } = require('../server');

const router = express.Router();

// Login endpoint
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password required' });
    }
    
    const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    
    // BUG: Timing attack - different messages reveal user existence
    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'User not found' });
    }
    
    const user = result.rows[0];
    const validPassword = await bcrypt.compare(password, user.password);
    
    if (!validPassword) {
      return res.status(401).json({ error: 'Wrong password' });
    }
    
    // BUG: No token expiration
    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET
    );
    
    // BUG: Sending password hash in response
    res.json({ 
      token, 
      user: {
        id: user.id,
        email: user.email,
        password: user.password,
        name: user.name
      }
    });
  } catch (error) {
    logger.error('Login error:', error);
    res.status(500).json({ error: 'Login failed' });
  }
});

// Refresh token endpoint
router.post('/refresh', (req, res) => {
  const { token } = req.body;
  
  // BUG: Using decode instead of verify
  const decoded = jwt.decode(token);
  
  if (!decoded) {
    return res.status(401).json({ error: 'Invalid token' });
  }
  
  const newToken = jwt.sign(
    { id: decoded.id, email: decoded.email },
    process.env.JWT_SECRET,
    { expiresIn: '24h' }
  );
  
  res.json({ token: newToken });
});

// Logout endpoint
router.post('/logout', (req, res) => {
  // BUG: Can't actually invalidate JWT tokens this way
  res.json({ message: 'Logged out successfully' });
});

// Password reset
router.post('/reset-password', async (req, res) => {
  try {
    const { email, newPassword } = req.body;
    
    // BUG: No verification token or old password check
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    
    const result = await pool.query(
      'UPDATE users SET password = $1 WHERE email = $2 RETURNING id',
      [hashedPassword, email]
    );
    
    // BUG: Reveals if email exists
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    res.json({ message: 'Password reset successfully' });
  } catch (error) {
    logger.error('Password reset error:', error);
    res.status(500).json({ error: 'Failed to reset password' });
  }
});

module.exports = router;
