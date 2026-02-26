const mongoose = require('mongoose');

const conductorSchema = new mongoose.Schema(
  {
    depotId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Depot',
      required: [true, 'Depot is required'],
    },
    name: {
      type: String,
      required: [true, 'Conductor name is required'],
      trim: true,
    },
    contactNumber: {
      type: String,
      required: [true, 'Contact number is required'],
      trim: true,
    },
    availability: {
      type: String,
      enum: ['available', 'on_duty', 'off', 'leave'],
      default: 'available',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Conductor', conductorSchema);
