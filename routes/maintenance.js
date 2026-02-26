const express = require('express');
const { getMaintenanceRecords, getMaintenanceRecord, createMaintenanceRecord, updateMaintenanceRecord, deleteMaintenanceRecord, getMaintenanceDue } = require('../controllers/maintenanceController');
const { protect, depotManagerOrAdmin, scopeDepot } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { createMaintenanceRules, updateMaintenanceRules } = require('../validators/maintenanceValidator');

const router = express.Router();

router.use(protect, depotManagerOrAdmin, scopeDepot);

router.get('/', getMaintenanceRecords);
router.get('/due', getMaintenanceDue);
router.get('/:id', getMaintenanceRecord);
router.post('/', createMaintenanceRules, validate, createMaintenanceRecord);
router.put('/:id', updateMaintenanceRules, validate, updateMaintenanceRecord);
router.delete('/:id', deleteMaintenanceRecord);

module.exports = router;
