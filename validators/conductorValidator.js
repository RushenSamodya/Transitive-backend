const { body } = require('express-validator');

const createConductorRules = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('contactNumber').trim().notEmpty().withMessage('Contact number is required'),
  body('availability')
    .optional()
    .isIn(['available', 'on_duty', 'off', 'leave'])
    .withMessage('Invalid availability status'),
];

const updateConductorRules = [
  body('name').optional().trim().notEmpty().withMessage('Name cannot be empty'),
  body('contactNumber').optional().trim().notEmpty().withMessage('Contact number cannot be empty'),
  body('availability')
    .optional()
    .isIn(['available', 'on_duty', 'off', 'leave'])
    .withMessage('Invalid availability status'),
];

module.exports = { createConductorRules, updateConductorRules };
