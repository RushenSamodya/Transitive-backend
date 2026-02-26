const Depot = require('../models/Depot');

const notFound = () => {
  const err = new Error('Depot not found');
  err.statusCode = 404;
  return err;
};

const getAllDepots = async () =>
  Depot.find().populate('managerId', 'name email');

const getDepotById = async (id) => {
  const depot = await Depot.findById(id).populate('managerId', 'name email');
  if (!depot) throw notFound();
  return depot;
};

const createDepot = async (data) => Depot.create(data);

const updateDepot = async (id, data) => {
  const depot = await Depot.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  if (!depot) throw notFound();
  return depot;
};

const deleteDepot = async (id) => {
  const depot = await Depot.findByIdAndDelete(id);
  if (!depot) throw notFound();
};

module.exports = { getAllDepots, getDepotById, createDepot, updateDepot, deleteDepot };
