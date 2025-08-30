const { signup, login, logout } = require('./authController');
const { requireAuth } = require('./middleware');

module.exports = {
  signup,
  login,
  logout,
  requireAuth
};