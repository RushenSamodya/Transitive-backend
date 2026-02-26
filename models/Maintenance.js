const mongoose = require('mongoose');

const maintenanceSchema = new mongoose.Schema(
  {
    depotId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Depot',
      required: [true, 'Depot is required'],
    },
    busId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Bus',
      required: [true, 'Bus is required'],
    },
    type: {
      type: String,
      enum: ['routine', 'repair', 'breakdown'],
      required: [true, 'Maintenance type is required'],
    },
    scheduledDate: {
      type: Date,
      required: [true, 'Scheduled date is required'],
    },
    completedDate: {
      type: Date,
      default: null,
    },
    description: {
      type: String,
      trim: true,
      default: '',
    },
    cost: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ['scheduled', 'in_progress', 'completed'],
      default: 'scheduled',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Maintenance', maintenanceSchema);
