const Schedule = require('../models/Schedule');
const Bus = require('../models/Bus');
const Driver = require('../models/Driver');
const Conductor = require('../models/Conductor');

// --- Time helpers ---

const toMinutes = (timeStr) => {
  const [h, m] = timeStr.split(':').map(Number);
  return h * 60 + m;
};

const rangesOverlap = (s1, e1, s2, e2) => s1 < e2 && s2 < e1;

// --- Core conflict detection ---

const checkConflicts = async (date, departureTime, arrivalTime, busId, driverId, conductorId, excludeScheduleId = null) => {
  const depMins = toMinutes(departureTime);
  const arrMins = toMinutes(arrivalTime);
  const newBufferStart = Math.max(0, depMins - 60);
  const newBufferEnd = Math.min(23 * 60 + 59, arrMins + 60);

  const sameDay = new Date(date);
  sameDay.setHours(0, 0, 0, 0);
  const nextDay = new Date(sameDay);
  nextDay.setDate(nextDay.getDate() + 1);

  const query = {
    date: { $gte: sameDay, $lt: nextDay },
    status: { $nin: ['cancelled'] },
    $or: [{ busId }, { driverId }, { conductorId }],
  };
  if (excludeScheduleId) query._id = { $ne: excludeScheduleId };

  const existing = await Schedule.find(query);
  const conflicts = [];

  for (const s of existing) {
    const sBufStart = toMinutes(s.bufferStart || s.departureTime);
    const sBufEnd = toMinutes(s.bufferEnd || s.arrivalTime);

    if (!rangesOverlap(newBufferStart, newBufferEnd, sBufStart, sBufEnd)) continue;

    if (s.busId.toString() === busId.toString())
      conflicts.push(`Bus is already scheduled (with 1hr buffer) in schedule ${s._id}`);
    if (s.driverId.toString() === driverId.toString())
      conflicts.push(`Driver is already scheduled (with 1hr buffer) in schedule ${s._id}`);
    if (s.conductorId.toString() === conductorId.toString())
      conflicts.push(`Conductor is already scheduled (with 1hr buffer) in schedule ${s._id}`);
  }

  return conflicts;
};

// --- Resource validation ---

const validateScheduleResources = async (busId, driverId, conductorId) => {
  const bus = await Bus.findById(busId);
  if (!bus) {
    const err = new Error('Bus not found');
    err.statusCode = 404;
    throw err;
  }
  if (bus.status !== 'active') {
    const err = new Error(`Bus is not active (current status: ${bus.status})`);
    err.statusCode = 400;
    throw err;
  }

  const driver = await Driver.findById(driverId);
  if (!driver) {
    const err = new Error('Driver not found');
    err.statusCode = 404;
    throw err;
  }

  const conductor = await Conductor.findById(conductorId);
  if (!conductor) {
    const err = new Error('Conductor not found');
    err.statusCode = 404;
    throw err;
  }
};

// --- CRUD operations ---

const getAllSchedules = async (depotFilter) =>
  Schedule.find(depotFilter)
    .populate('routeId', 'routeName startLocation endLocation')
    .populate('busId', 'number model')
    .populate('driverId', 'name contactNumber')
    .populate('conductorId', 'name contactNumber')
    .populate('depotId', 'name city');

const getScheduleById = async (id, depotFilter) => {
  const schedule = await Schedule.findOne({ _id: id, ...depotFilter })
    .populate('routeId')
    .populate('busId')
    .populate('driverId')
    .populate('conductorId')
    .populate('depotId', 'name city');
  if (!schedule) {
    const err = new Error('Schedule not found');
    err.statusCode = 404;
    throw err;
  }
  return schedule;
};

const getFlaggedSchedules = async (depotFilter) =>
  Schedule.find({ flaggedForReassignment: true, ...depotFilter })
    .populate('busId', 'number model status')
    .populate('driverId', 'name')
    .populate('conductorId', 'name');

const createSchedule = async (data, user) => {
  if (user.role === 'depot_manager') data.depotId = user.depotId;

  const { date, departureTime, arrivalTime, busId, driverId, conductorId } = data;

  await validateScheduleResources(busId, driverId, conductorId);

  const conflicts = await checkConflicts(date, departureTime, arrivalTime, busId, driverId, conductorId);
  if (conflicts.length > 0) {
    const err = new Error('Scheduling conflict detected');
    err.statusCode = 409;
    err.conflicts = conflicts;
    throw err;
  }

  const schedule = await Schedule.create(data);

  await Driver.findByIdAndUpdate(driverId, { availability: 'on_duty' });
  await Conductor.findByIdAndUpdate(conductorId, { availability: 'on_duty' });

  return schedule;
};

const updateSchedule = async (id, data, depotFilter) => {
  const existing = await Schedule.findOne({ _id: id, ...depotFilter });
  if (!existing) {
    const err = new Error('Schedule not found');
    err.statusCode = 404;
    throw err;
  }

  const schedulingFieldChanged =
    data.date || data.departureTime || data.arrivalTime ||
    data.busId || data.driverId || data.conductorId;

  if (schedulingFieldChanged) {
    const date = data.date || existing.date;
    const departureTime = data.departureTime || existing.departureTime;
    const arrivalTime = data.arrivalTime || existing.arrivalTime;
    const busId = data.busId || existing.busId;
    const driverId = data.driverId || existing.driverId;
    const conductorId = data.conductorId || existing.conductorId;

    const conflicts = await checkConflicts(date, departureTime, arrivalTime, busId, driverId, conductorId, existing._id);
    if (conflicts.length > 0) {
      const err = new Error('Scheduling conflict detected');
      err.statusCode = 409;
      err.conflicts = conflicts;
      throw err;
    }
  }

  if (data.busId || data.driverId || data.conductorId) {
    data.flaggedForReassignment = false;
    data.flagReason = null;
  }

  return Schedule.findOneAndUpdate({ _id: id, ...depotFilter }, data, {
    new: true,
    runValidators: true,
  });
};

const deleteSchedule = async (id, depotFilter) => {
  const schedule = await Schedule.findOneAndDelete({ _id: id, ...depotFilter });
  if (!schedule) {
    const err = new Error('Schedule not found');
    err.statusCode = 404;
    throw err;
  }
};

module.exports = {
  getAllSchedules,
  getScheduleById,
  getFlaggedSchedules,
  createSchedule,
  updateSchedule,
  deleteSchedule,
};
