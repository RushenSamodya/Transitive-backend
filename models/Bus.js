const mongoose = require('mongoose');

const busSchema = new mongoose.Schema(
  {
    depotId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Depot',
      required: [true, 'Depot is required'],
    },
    model: {
      type: String,
      required: [true, 'Bus model is required'],
      trim: true,
    },
    number: {
      type: String,
      required: [true, 'Bus number is required'],
      unique: true,
      trim: true,
    },
    mileage: {
      type: Number,
      default: 0,
    },
    dailyFuelConsumption: {
      type: Number,
      default: 0,
    },
    dailyRevenue: {
      type: Number,
      default: 0,
    },
    maintenanceCost: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ['active', 'inactive', 'maintenance', 'breakdown'],
      default: 'active',
    },
    lastServiceDate: {
      type: Date,
      default: null,
    },
    nextServiceDue: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Bus', busSchema);
