const { body } = require('express-validator');

const createDriverRules = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('contactNumber').trim().notEmpty().withMessage('Contact number is required'),
  body('licenseNumber').trim().notEmpty().withMessage('License number is required'),
  body('licenseExpiry').isISO8601().toDate().withMessage('Valid license expiry date is required'),
  body('availability')
    .optional()
    .isIn(['available', 'on_duty', 'off', 'leave'])
    .withMessage('Invalid availability status'),
];

const updateDriverRules = [
  body('name').optional().trim().notEmpty().withMessage('Name cannot be empty'),
  body('contactNumber').optional().trim().notEmpty().withMessage('Contact number cannot be empty'),
  body('licenseNumber').optional().trim().notEmpty().withMessage('License number cannot be empty'),
  body('licenseExpiry').optional().isISO8601().toDate().withMessage('Valid license expiry date is required'),
  body('availability')
    .optional()
    .isIn(['available', 'on_duty', 'off', 'leave'])
    .withMessage('Invalid availability status'),
];

module.exports = { createDriverRules, updateDriverRules };
