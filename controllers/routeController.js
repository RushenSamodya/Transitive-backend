const routeService = require('../services/routeService');

const getRoutes = async (req, res) => {
  try {
    const routes = await routeService.getAllRoutes();
    return res.status(200).json({ success: true, count: routes.length, data: routes });
  } catch (err) {
    return res.status(err.statusCode || 500).json({ success: false, message: err.message });
  }
};

const getRoute = async (req, res) => {
  try {
    const route = await routeService.getRouteById(req.params.id);
    return res.status(200).json({ success: true, data: route });
  } catch (err) {
    return res.status(err.statusCode || 500).json({ success: false, message: err.message });
  }
};

const createRoute = async (req, res) => {
  try {
    const route = await routeService.createRoute(req.body);
    return res.status(201).json({ success: true, data: route });
  } catch (err) {
    return res.status(err.statusCode || 500).json({ success: false, message: err.message });
  }
};

const updateRoute = async (req, res) => {
  try {
    const route = await routeService.updateRoute(req.params.id, req.body);
    return res.status(200).json({ success: true, data: route });
  } catch (err) {
    return res.status(err.statusCode || 500).json({ success: false, message: err.message });
  }
};

const deleteRoute = async (req, res) => {
  try {
    await routeService.deleteRoute(req.params.id);
    return res.status(200).json({ success: true, message: 'Route deleted' });
  } catch (err) {
    return res.status(err.statusCode || 500).json({ success: false, message: err.message });
  }
};

module.exports = { getRoutes, getRoute, createRoute, updateRoute, deleteRoute };
