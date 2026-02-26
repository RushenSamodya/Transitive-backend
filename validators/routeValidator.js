const { body } = require('express-validator');

const createRouteRules = [
  body('routeName').trim().notEmpty().withMessage('Route name is required'),
  body('startLocation').trim().notEmpty().withMessage('Start location is required'),
  body('endLocation').trim().notEmpty().withMessage('End location is required'),
  body('distanceKm')
    .isFloat({ min: 0 }).withMessage('Distance must be a positive number'),
  body('estimatedDuration')
    .isInt({ min: 1 }).withMessage('Estimated duration must be a positive integer (minutes)'),
];

const updateRouteRules = [
  body('routeName').optional().trim().notEmpty().withMessage('Route name cannot be empty'),
  body('startLocation').optional().trim().notEmpty().withMessage('Start location cannot be empty'),
  body('endLocation').optional().trim().notEmpty().withMessage('End location cannot be empty'),
  body('distanceKm')
    .optional()
    .isFloat({ min: 0 }).withMessage('Distance must be a positive number'),
  body('estimatedDuration')
    .optional()
    .isInt({ min: 1 }).withMessage('Estimated duration must be a positive integer (minutes)'),
];

module.exports = { createRouteRules, updateRouteRules };
