const jwt = require('jsonwebtoken');

const authenticate = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }
  
  try {
    // BUG: Not handling expired tokens properly
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // BUG: Not fetching full user data
    req.user = decoded;
    
    next();
  } catch (error) {
    // BUG: Generic error, not distinguishing expired vs invalid
    return res.status(401).json({ error: 'Invalid token' });
  }
};

const authorize = (roles) => {
  return (req, res, next) => {
    // BUG: req.user doesn't have role property
    if (!req.user.role || !roles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Insufficient permissions' });
    }
    next();
  };
};

module.exports = { authenticate, authorize };
