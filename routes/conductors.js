const express = require('express');
const { getConductors, getConductor, createConductor, updateConductor, deleteConductor } = require('../controllers/conductorController');
const { protect, depotManagerOrAdmin, scopeDepot } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { createConductorRules, updateConductorRules } = require('../validators/conductorValidator');

const router = express.Router();

router.use(protect, depotManagerOrAdmin, scopeDepot);

router.get('/', getConductors);
router.get('/:id', getConductor);
router.post('/', createConductorRules, validate, createConductor);
router.put('/:id', updateConductorRules, validate, updateConductor);
router.delete('/:id', deleteConductor);

module.exports = router;
