const express = require('express');
const { getSchedules, getSchedule, getFlaggedSchedules, createSchedule, updateSchedule, deleteSchedule } = require('../controllers/scheduleController');
const { protect, depotManagerOrAdmin, scopeDepot } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { createScheduleRules, updateScheduleRules } = require('../validators/scheduleValidator');

const router = express.Router();

router.use(protect, depotManagerOrAdmin, scopeDepot);

router.get('/', getSchedules);
router.get('/flagged', getFlaggedSchedules);
router.get('/:id', getSchedule);
router.post('/', createScheduleRules, validate, createSchedule);
router.put('/:id', updateScheduleRules, validate, updateSchedule);
router.delete('/:id', deleteSchedule);

module.exports = router;
