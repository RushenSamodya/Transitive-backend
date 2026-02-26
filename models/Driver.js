const mongoose = require('mongoose');

const driverSchema = new mongoose.Schema(
  {
    depotId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Depot',
      required: [true, 'Depot is required'],
    },
    name: {
      type: String,
      required: [true, 'Driver name is required'],
      trim: true,
    },
    contactNumber: {
      type: String,
      required: [true, 'Contact number is required'],
      trim: true,
    },
    licenseNumber: {
      type: String,
      required: [true, 'License number is required'],
      unique: true,
      trim: true,
    },
    licenseExpiry: {
      type: Date,
      required: [true, 'License expiry date is required'],
    },
    availability: {
      type: String,
      enum: ['available', 'on_duty', 'off', 'leave'],
      default: 'available',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Driver', driverSchema);
