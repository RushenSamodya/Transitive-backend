const mongoose = require('mongoose');

const scheduleSchema = new mongoose.Schema(
  {
    depotId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Depot',
      required: [true, 'Depot is required'],
    },
    routeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Route',
      required: [true, 'Route is required'],
    },
    busId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Bus',
      required: [true, 'Bus is required'],
    },
    driverId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Driver',
      required: [true, 'Driver is required'],
    },
    conductorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Conductor',
      required: [true, 'Conductor is required'],
    },
    date: {
      type: Date,
      required: [true, 'Date is required'],
    },
    departureTime: {
      type: String, // "HH:MM" 24-hour format
      required: [true, 'Departure time is required'],
    },
    arrivalTime: {
      type: String, // "HH:MM" 24-hour format
      required: [true, 'Arrival time is required'],
    },
    // Computed buffer windows (departure - 1hr, arrival + 1hr)
    bufferStart: {
      type: String,
    },
    bufferEnd: {
      type: String,
    },
    status: {
      type: String,
      enum: ['scheduled', 'in_progress', 'completed', 'cancelled'],
      default: 'scheduled',
    },
    tripsTotal: {
      type: Number,
      default: 1,
    },
    tripsDone: {
      type: Number,
      default: 0,
    },
    tripsRemaining: {
      type: Number,
      default: 1,
    },
    flaggedForReassignment: {
      type: Boolean,
      default: false,
    },
    flagReason: {
      type: String,
      default: null,
    },
  },
  { timestamps: true }
);

// Auto-compute buffer windows before saving
scheduleSchema.pre('save', function (next) {
  if (this.departureTime) {
    const [depH, depM] = this.departureTime.split(':').map(Number);
    const bufStartTotal = depH * 60 + depM - 60;
    const bufStartH = Math.floor(Math.abs(bufStartTotal) / 60) * (bufStartTotal < 0 ? -1 : 1);
    const bufStartMin = Math.abs(bufStartTotal) % 60;
    // Clamp to 00:00 if negative
    if (bufStartTotal < 0) {
      this.bufferStart = '00:00';
    } else {
      this.bufferStart = `${String(Math.floor(bufStartTotal / 60)).padStart(2, '0')}:${String(bufStartTotal % 60).padStart(2, '0')}`;
    }
  }
  if (this.arrivalTime) {
    const [arrH, arrM] = this.arrivalTime.split(':').map(Number);
    const bufEndTotal = arrH * 60 + arrM + 60;
    const clampedEnd = Math.min(bufEndTotal, 23 * 60 + 59);
    this.bufferEnd = `${String(Math.floor(clampedEnd / 60)).padStart(2, '0')}:${String(clampedEnd % 60).padStart(2, '0')}`;
  }
  this.tripsRemaining = this.tripsTotal - this.tripsDone;
  next();
});

module.exports = mongoose.model('Schedule', scheduleSchema);
