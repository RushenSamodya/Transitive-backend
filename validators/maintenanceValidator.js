const { body } = require('express-validator');

const createMaintenanceRules = [
  body('busId').isMongoId().withMessage('Valid bus ID is required'),
  body('type')
    .isIn(['routine', 'repair', 'breakdown']).withMessage('Type must be routine, repair, or breakdown'),
  body('scheduledDate').isISO8601().toDate().withMessage('Valid scheduled date is required'),
  body('description').optional().trim(),
  body('cost').optional().isFloat({ min: 0 }).withMessage('Cost must be a positive number'),
];

const updateMaintenanceRules = [
  body('type')
    .optional()
    .isIn(['routine', 'repair', 'breakdown']).withMessage('Type must be routine, repair, or breakdown'),
  body('scheduledDate').optional().isISO8601().toDate().withMessage('Valid scheduled date is required'),
  body('completedDate').optional().isISO8601().toDate().withMessage('Valid completed date is required'),
  body('status')
    .optional()
    .isIn(['scheduled', 'in_progress', 'completed']).withMessage('Invalid maintenance status'),
  body('description').optional().trim(),
  body('cost').optional().isFloat({ min: 0 }).withMessage('Cost must be a positive number'),
];

module.exports = { createMaintenanceRules, updateMaintenanceRules };
