const Conductor = require('../models/Conductor');

const notFound = () => {
  const err = new Error('Conductor not found');
  err.statusCode = 404;
  return err;
};

const getAllConductors = async (depotFilter) =>
  Conductor.find(depotFilter).populate('depotId', 'name city');

const getConductorById = async (id, depotFilter) => {
  const conductor = await Conductor.findOne({ _id: id, ...depotFilter }).populate('depotId', 'name city');
  if (!conductor) throw notFound();
  return conductor;
};

const createConductor = async (data, user) => {
  if (user.role === 'depot_manager') data.depotId = user.depotId;
  return Conductor.create(data);
};

const updateConductor = async (id, data, depotFilter) => {
  const conductor = await Conductor.findOneAndUpdate(
    { _id: id, ...depotFilter },
    data,
    { new: true, runValidators: true }
  );
  if (!conductor) throw notFound();
  return conductor;
};

const deleteConductor = async (id, depotFilter) => {
  const conductor = await Conductor.findOneAndDelete({ _id: id, ...depotFilter });
  if (!conductor) throw notFound();
};

module.exports = { getAllConductors, getConductorById, createConductor, updateConductor, deleteConductor };
