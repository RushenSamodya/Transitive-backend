const { body } = require('express-validator');

const createBusRules = [
  body('model').trim().notEmpty().withMessage('Bus model is required'),
  body('number').trim().notEmpty().withMessage('Bus number is required'),
  body('depotId').optional().isMongoId().withMessage('Invalid depot ID'),
  body('status')
    .optional()
    .isIn(['active', 'inactive', 'maintenance', 'breakdown'])
    .withMessage('Invalid bus status'),
  body('mileage').optional().isFloat({ min: 0 }).withMessage('Mileage must be a positive number'),
  body('dailyFuelConsumption').optional().isFloat({ min: 0 }).withMessage('Fuel consumption must be a positive number'),
  body('dailyRevenue').optional().isFloat({ min: 0 }).withMessage('Daily revenue must be a positive number'),
  body('maintenanceCost').optional().isFloat({ min: 0 }).withMessage('Maintenance cost must be a positive number'),
];

const updateBusRules = [
  body('model').optional().trim().notEmpty().withMessage('Bus model cannot be empty'),
  body('number').optional().trim().notEmpty().withMessage('Bus number cannot be empty'),
  body('status')
    .optional()
    .isIn(['active', 'inactive', 'maintenance', 'breakdown'])
    .withMessage('Invalid bus status'),
  body('mileage').optional().isFloat({ min: 0 }).withMessage('Mileage must be a positive number'),
  body('dailyFuelConsumption').optional().isFloat({ min: 0 }).withMessage('Fuel consumption must be a positive number'),
  body('dailyRevenue').optional().isFloat({ min: 0 }).withMessage('Daily revenue must be a positive number'),
  body('maintenanceCost').optional().isFloat({ min: 0 }).withMessage('Maintenance cost must be a positive number'),
];

module.exports = { createBusRules, updateBusRules };
