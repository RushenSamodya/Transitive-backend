const express = require('express');
const { getDepots, getDepot, createDepot, updateDepot, deleteDepot } = require('../controllers/depotController');
const { protect, adminOnly } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { createDepotRules, updateDepotRules } = require('../validators/depotValidator');

const router = express.Router();

router.use(protect);

router.get('/', getDepots);
router.get('/:id', getDepot);
router.post('/', adminOnly, createDepotRules, validate, createDepot);
router.put('/:id', adminOnly, updateDepotRules, validate, updateDepot);
router.delete('/:id', adminOnly, deleteDepot);

module.exports = router;
