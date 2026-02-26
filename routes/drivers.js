const express = require('express');
const { getDrivers, getDriver, createDriver, updateDriver, deleteDriver } = require('../controllers/driverController');
const { protect, depotManagerOrAdmin, scopeDepot } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { createDriverRules, updateDriverRules } = require('../validators/driverValidator');

const router = express.Router();

router.use(protect, depotManagerOrAdmin, scopeDepot);

router.get('/', getDrivers);
router.get('/:id', getDriver);
router.post('/', createDriverRules, validate, createDriver);
router.put('/:id', updateDriverRules, validate, updateDriver);
router.delete('/:id', deleteDriver);

module.exports = router;
