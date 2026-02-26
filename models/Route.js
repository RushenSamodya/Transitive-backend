const mongoose = require('mongoose');

const routeSchema = new mongoose.Schema(
  {
    routeName: {
      type: String,
      required: [true, 'Route name is required'],
      trim: true,
    },
    startLocation: {
      type: String,
      required: [true, 'Start location is required'],
      trim: true,
    },
    endLocation: {
      type: String,
      required: [true, 'End location is required'],
      trim: true,
    },
    distanceKm: {
      type: Number,
      required: [true, 'Distance is required'],
      min: 0,
    },
    estimatedDuration: {
      type: Number, // in minutes
      required: [true, 'Estimated duration is required'],
      min: 0,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Route', routeSchema);
