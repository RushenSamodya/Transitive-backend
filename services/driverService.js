const Driver = require('../models/Driver');

const notFound = () => {
  const err = new Error('Driver not found');
  err.statusCode = 404;
  return err;
};

const getAllDrivers = async (depotFilter) =>
  Driver.find(depotFilter).populate('depotId', 'name city');

const getDriverById = async (id, depotFilter) => {
  const driver = await Driver.findOne({ _id: id, ...depotFilter }).populate('depotId', 'name city');
  if (!driver) throw notFound();
  return driver;
};

const createDriver = async (data, user) => {
  if (user.role === 'depot_manager') data.depotId = user.depotId;
  try {
    return await Driver.create(data);
  } catch (err) {
    if (err.code === 11000) {
      const conflict = new Error('License number already exists');
      conflict.statusCode = 409;
      throw conflict;
    }
    throw err;
  }
};

const updateDriver = async (id, data, depotFilter) => {
  const driver = await Driver.findOneAndUpdate(
    { _id: id, ...depotFilter },
    data,
    { new: true, runValidators: true }
  );
  if (!driver) throw notFound();
  return driver;
};

const deleteDriver = async (id, depotFilter) => {
  const driver = await Driver.findOneAndDelete({ _id: id, ...depotFilter });
  if (!driver) throw notFound();
};

module.exports = { getAllDrivers, getDriverById, createDriver, updateDriver, deleteDriver };
