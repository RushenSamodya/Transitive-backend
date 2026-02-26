const express = require('express');
const { getRoutes, getRoute, createRoute, updateRoute, deleteRoute } = require('../controllers/routeController');
const { protect, adminOnly, depotManagerOrAdmin } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { createRouteRules, updateRouteRules } = require('../validators/routeValidator');

const router = express.Router();

router.use(protect);

router.get('/', depotManagerOrAdmin, getRoutes);
router.get('/:id', depotManagerOrAdmin, getRoute);
router.post('/', adminOnly, createRouteRules, validate, createRoute);
router.put('/:id', adminOnly, updateRouteRules, validate, updateRoute);
router.delete('/:id', adminOnly, deleteRoute);

module.exports = router;
