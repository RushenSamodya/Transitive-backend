const Maintenance = require('../models/Maintenance');
const Bus = require('../models/Bus');

const notFound = () => {
  const err = new Error('Maintenance record not found');
  err.statusCode = 404;
  return err;
};

const getAllRecords = async (depotFilter) =>
  Maintenance.find(depotFilter)
    .populate('busId', 'number model status')
    .populate('depotId', 'name city');

const getRecordById = async (id, depotFilter) => {
  const record = await Maintenance.findOne({ _id: id, ...depotFilter })
    .populate('busId', 'number model status lastServiceDate nextServiceDue')
    .populate('depotId', 'name city');
  if (!record) throw notFound();
  return record;
};

const createRecord = async (data, user) => {
  if (user.role === 'depot_manager') data.depotId = user.depotId;

  const bus = await Bus.findById(data.busId);
  if (!bus) {
    const err = new Error('Bus not found');
    err.statusCode = 404;
    throw err;
  }

  const record = await Maintenance.create(data);

  const statusMap = { breakdown: 'breakdown', routine: 'maintenance', repair: 'maintenance' };
  if (statusMap[data.type]) {
    await Bus.findByIdAndUpdate(data.busId, { status: statusMap[data.type] });
  }

  return record;
};

const updateRecord = async (id, data, depotFilter) => {
  const record = await Maintenance.findOneAndUpdate(
    { _id: id, ...depotFilter },
    data,
    { new: true, runValidators: true }
  );
  if (!record) throw notFound();

  if (data.status === 'completed') {
    const completedDate = data.completedDate || new Date();
    const nextServiceDue = new Date(completedDate);
    nextServiceDue.setMonth(nextServiceDue.getMonth() + 1);

    await Bus.findByIdAndUpdate(record.busId, {
      status: 'active',
      lastServiceDate: completedDate,
      nextServiceDue,
    });
  }

  return record;
};

const deleteRecord = async (id, depotFilter) => {
  const record = await Maintenance.findOneAndDelete({ _id: id, ...depotFilter });
  if (!record) throw notFound();
};

const getBusesDueForMaintenance = async (depotFilter) => {
  const today = new Date();
  const sevenDaysLater = new Date();
  sevenDaysLater.setDate(today.getDate() + 7);

  const buses = await Bus.find({
    ...depotFilter,
    nextServiceDue: { $lte: sevenDaysLater },
  }).select('number model status lastServiceDate nextServiceDue depotId');

  return buses.map((bus) => ({
    busId: bus._id,
    busNumber: bus.number,
    model: bus.model,
    status: bus.status,
    lastServiceDate: bus.lastServiceDate,
    nextServiceDue: bus.nextServiceDue,
    isOverdue: bus.nextServiceDue < today,
  }));
};

module.exports = {
  getAllRecords,
  getRecordById,
  createRecord,
  updateRecord,
  deleteRecord,
  getBusesDueForMaintenance,
};
