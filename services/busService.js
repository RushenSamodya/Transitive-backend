const Bus = require('../models/Bus');
const Schedule = require('../models/Schedule');

const notFound = () => {
  const err = new Error('Bus not found');
  err.statusCode = 404;
  return err;
};

const getAllBuses = async (depotFilter) =>
  Bus.find(depotFilter).populate('depotId', 'name city');

const getBusById = async (id, depotFilter) => {
  const bus = await Bus.findOne({ _id: id, ...depotFilter }).populate('depotId', 'name city');
  if (!bus) throw notFound();
  return bus;
};

const createBus = async (data, user) => {
  if (user.role === 'depot_manager') data.depotId = user.depotId;
  try {
    return await Bus.create(data);
  } catch (err) {
    if (err.code === 11000) {
      const conflict = new Error('Bus number already exists');
      conflict.statusCode = 409;
      throw conflict;
    }
    throw err;
  }
};

const updateBus = async (id, data, depotFilter) => {
  const bus = await Bus.findOneAndUpdate(
    { _id: id, ...depotFilter },
    data,
    { new: true, runValidators: true }
  );
  if (!bus) throw notFound();

  if (data.status === 'inactive' || data.status === 'breakdown') {
    await Schedule.updateMany(
      { busId: bus._id, status: { $in: ['scheduled', 'in_progress'] } },
      {
        flaggedForReassignment: true,
        flagReason: `Bus ${bus.number} marked as ${data.status}`,
      }
    );
  }

  return bus;
};

const deleteBus = async (id, depotFilter) => {
  const bus = await Bus.findOneAndDelete({ _id: id, ...depotFilter });
  if (!bus) throw notFound();
};

const getBusMaintenanceStatus = async (id, depotFilter) => {
  const bus = await Bus.findOne({ _id: id, ...depotFilter });
  if (!bus) throw notFound();

  const today = new Date();
  const dueDate = bus.nextServiceDue ? new Date(bus.nextServiceDue) : null;
  const isOverdue = dueDate && dueDate < today;
  const isDueSoon = dueDate && !isOverdue && (dueDate - today) / (1000 * 60 * 60 * 24) <= 7;

  return {
    busId: bus._id,
    busNumber: bus.number,
    lastServiceDate: bus.lastServiceDate,
    nextServiceDue: bus.nextServiceDue,
    isOverdue,
    isDueSoon,
    status: bus.status,
  };
};

module.exports = { getAllBuses, getBusById, createBus, updateBus, deleteBus, getBusMaintenanceStatus };
