const express = require('express');
const { getBuses, getBus, createBus, updateBus, deleteBus, getBusMaintenanceStatus } = require('../controllers/busController');
const { protect, depotManagerOrAdmin, scopeDepot } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { createBusRules, updateBusRules } = require('../validators/busValidator');

const router = express.Router();

router.use(protect, depotManagerOrAdmin, scopeDepot);

router.get('/', getBuses);
router.get('/maintenance-status/:id', getBusMaintenanceStatus);
router.get('/:id', getBus);
router.post('/', createBusRules, validate, createBus);
router.put('/:id', updateBusRules, validate, updateBus);
router.delete('/:id', deleteBus);

module.exports = router;
