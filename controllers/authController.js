const authService = require('../services/authService');

// POST /api/auth/register
const register = async (req, res) => {
  try {
    const data = await authService.registerUser(req.body);
    return res.status(201).json({ success: true, message: 'User registered successfully', data });
  } catch (err) {
    return res.status(err.statusCode || 500).json({ success: false, message: err.message });
  }
};

// POST /api/auth/login
const login = async (req, res) => {
  try {
    const data = await authService.loginUser(req.body);
    return res.status(200).json({ success: true, message: 'Login successful', data });
  } catch (err) {
    return res.status(err.statusCode || 500).json({ success: false, message: err.message });
  }
};

// GET /api/auth/me
const getMe = async (req, res) => {
  return res.status(200).json({ success: true, data: req.user });
};

module.exports = { register, login, getMe };
