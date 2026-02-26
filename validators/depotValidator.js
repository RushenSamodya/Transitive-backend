const { body } = require('express-validator');

const createDepotRules = [
  body('name').trim().notEmpty().withMessage('Depot name is required'),
  body('location').trim().notEmpty().withMessage('Location is required'),
  body('city').trim().notEmpty().withMessage('City is required'),
  body('contactNumber').trim().notEmpty().withMessage('Contact number is required'),
  body('managerId').optional().isMongoId().withMessage('Invalid manager ID'),
];

const updateDepotRules = [
  body('name').optional().trim().notEmpty().withMessage('Depot name cannot be empty'),
  body('location').optional().trim().notEmpty().withMessage('Location cannot be empty'),
  body('city').optional().trim().notEmpty().withMessage('City cannot be empty'),
  body('contactNumber').optional().trim().notEmpty().withMessage('Contact number cannot be empty'),
  body('managerId').optional().isMongoId().withMessage('Invalid manager ID'),
];

module.exports = { createDepotRules, updateDepotRules };
