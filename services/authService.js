const jwt = require('jsonwebtoken');
const User = require('../models/User');

const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });

const registerUser = async ({ name, email, password, role, depotId }) => {
  const existing = await User.findOne({ email });
  if (existing) {
    const err = new Error('Email already registered');
    err.statusCode = 409;
    throw err;
  }

  const user = await User.create({ name, email, password, role, depotId: depotId || null });

  return {
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    depotId: user.depotId,
    token: generateToken(user._id),
  };
};

const loginUser = async ({ email, password }) => {
  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.matchPassword(password))) {
    const err = new Error('Invalid credentials');
    err.statusCode = 401;
    throw err;
  }

  return {
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    depotId: user.depotId,
    token: generateToken(user._id),
  };
};

module.exports = { registerUser, loginUser };
