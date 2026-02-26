const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Verify JWT and attach user to req
const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({ success: false, message: 'Not authorized, no token' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select('-password');
    if (!req.user) {
      return res.status(401).json({ success: false, message: 'User not found' });
    }
    next();
  } catch {
    return res.status(401).json({ success: false, message: 'Token invalid or expired' });
  }
};

// Only admin can access
const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'admin') return next();
  return res.status(403).json({ success: false, message: 'Access denied: admins only' });
};

// Admin or depot_manager can access, but depot_manager is scoped to their depot
const depotManagerOrAdmin = (req, res, next) => {
  if (req.user && (req.user.role === 'admin' || req.user.role === 'depot_manager')) return next();
  return res.status(403).json({ success: false, message: 'Access denied' });
};

// Attach depot filter for depot_manager — use in controllers
const scopeDepot = (req, res, next) => {
  if (req.user.role === 'depot_manager') {
    req.depotFilter = { depotId: req.user.depotId };
  } else {
    req.depotFilter = {};
  }
  next();
};

module.exports = { protect, adminOnly, depotManagerOrAdmin, scopeDepot };
