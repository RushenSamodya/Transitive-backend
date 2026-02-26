const Route = require('../models/Route');

const notFound = () => {
  const err = new Error('Route not found');
  err.statusCode = 404;
  return err;
};

const getAllRoutes = async () => Route.find();

const getRouteById = async (id) => {
  const route = await Route.findById(id);
  if (!route) throw notFound();
  return route;
};

const createRoute = async (data) => Route.create(data);

const updateRoute = async (id, data) => {
  const route = await Route.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  if (!route) throw notFound();
  return route;
};

const deleteRoute = async (id) => {
  const route = await Route.findByIdAndDelete(id);
  if (!route) throw notFound();
};

module.exports = { getAllRoutes, getRouteById, createRoute, updateRoute, deleteRoute };
