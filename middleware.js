const jwt = require('jsonwebtoken');
const { config } = require('./authController');
const User = require('./userModel');

async function requireAuth(req, res, next) {
  let token = req.cookies[config.cookieName];
  console.log('Cookie token:', token);
  if (!token && req.headers.authorization) {
    const parts = req.headers.authorization.split(' ');
    if (parts[0] === 'Bearer' && parts[1]) token = parts[1];
  }
  console.log('Final token:', token);
  if (!token) return res.status(401).json({ error: 'Not authenticated.' });

  try {
    const decoded = jwt.verify(token, config.jwtSecret);
    console.log('Decoded userId:', decoded.userId);
    req.user = await User.findById(decoded.userId).select('-password');
    console.log('User found:', req.user);
    if (!req.user) return res.status(401).json({ error: 'User not found.' });
    next();
  } catch (e) {
    console.log('JWT error:', e);
    return res.status(401).json({ error: 'Invalid or expired token.' });
  }
}

module.exports = { requireAuth };