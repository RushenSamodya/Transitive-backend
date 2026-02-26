const { body } = require('express-validator');

const updateUserRules = [
  body('name').optional().trim().notEmpty().withMessage('Name cannot be empty'),
  body('email').optional().isEmail().normalizeEmail().withMessage('Valid email is required'),
  body('role')
    .optional()
    .isIn(['admin', 'depot_manager']).withMessage('Role must be admin or depot_manager'),
  body('depotId')
    .optional()
    .isMongoId().withMessage('Invalid depot ID'),
];

module.exports = { updateUserRules };
