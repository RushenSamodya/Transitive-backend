const busService = require('../services/busService');

const getBuses = async (req, res) => {
  try {
    const buses = await busService.getAllBuses(req.depotFilter);
    return res.status(200).json({ success: true, count: buses.length, data: buses });
  } catch (err) {
    return res.status(err.statusCode || 500).json({ success: false, message: err.message });
  }
};

const getBus = async (req, res) => {
  try {
    const bus = await busService.getBusById(req.params.id, req.depotFilter);
    return res.status(200).json({ success: true, data: bus });
  } catch (err) {
    return res.status(err.statusCode || 500).json({ success: false, message: err.message });
  }
};

const createBus = async (req, res) => {
  try {
    const bus = await busService.createBus(req.body, req.user);
    return res.status(201).json({ success: true, data: bus });
  } catch (err) {
    return res.status(err.statusCode || 500).json({ success: false, message: err.message });
  }
};

const updateBus = async (req, res) => {
  try {
    const bus = await busService.updateBus(req.params.id, req.body, req.depotFilter);
    return res.status(200).json({ success: true, data: bus });
  } catch (err) {
    return res.status(err.statusCode || 500).json({ success: false, message: err.message });
  }
};

const deleteBus = async (req, res) => {
  try {
    await busService.deleteBus(req.params.id, req.depotFilter);
    return res.status(200).json({ success: true, message: 'Bus deleted' });
  } catch (err) {
    return res.status(err.statusCode || 500).json({ success: false, message: err.message });
  }
};

const getBusMaintenanceStatus = async (req, res) => {
  try {
    const data = await busService.getBusMaintenanceStatus(req.params.id, req.depotFilter);
    return res.status(200).json({ success: true, data });
  } catch (err) {
    return res.status(err.statusCode || 500).json({ success: false, message: err.message });
  }
};

module.exports = { getBuses, getBus, createBus, updateBus, deleteBus, getBusMaintenanceStatus };
