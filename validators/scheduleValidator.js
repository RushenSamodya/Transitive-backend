const { body } = require('express-validator');

const timeFormat = /^\d{2}:\d{2}$/;

const createScheduleRules = [
  body('routeId').isMongoId().withMessage('Valid route ID is required'),
  body('busId').isMongoId().withMessage('Valid bus ID is required'),
  body('driverId').isMongoId().withMessage('Valid driver ID is required'),
  body('conductorId').isMongoId().withMessage('Valid conductor ID is required'),
  body('date').isISO8601().toDate().withMessage('Valid date is required'),
  body('departureTime')
    .matches(timeFormat).withMessage('Departure time must be in HH:MM format'),
  body('arrivalTime')
    .matches(timeFormat).withMessage('Arrival time must be in HH:MM format'),
  body('tripsTotal')
    .optional()
    .isInt({ min: 1 }).withMessage('Trips total must be a positive integer'),
];

const updateScheduleRules = [
  body('routeId').optional().isMongoId().withMessage('Valid route ID is required'),
  body('busId').optional().isMongoId().withMessage('Valid bus ID is required'),
  body('driverId').optional().isMongoId().withMessage('Valid driver ID is required'),
  body('conductorId').optional().isMongoId().withMessage('Valid conductor ID is required'),
  body('date').optional().isISO8601().toDate().withMessage('Valid date is required'),
  body('departureTime')
    .optional()
    .matches(timeFormat).withMessage('Departure time must be in HH:MM format'),
  body('arrivalTime')
    .optional()
    .matches(timeFormat).withMessage('Arrival time must be in HH:MM format'),
  body('status')
    .optional()
    .isIn(['scheduled', 'in_progress', 'completed', 'cancelled'])
    .withMessage('Invalid schedule status'),
  body('tripsTotal')
    .optional()
    .isInt({ min: 1 }).withMessage('Trips total must be a positive integer'),
  body('tripsDone')
    .optional()
    .isInt({ min: 0 }).withMessage('Trips done must be a non-negative integer'),
];

module.exports = { createScheduleRules, updateScheduleRules };
