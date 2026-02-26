const driverService = require('../services/driverService');

const getDrivers = async (req, res) => {
  try {
    const drivers = await driverService.getAllDrivers(req.depotFilter);
    return res.status(200).json({ success: true, count: drivers.length, data: drivers });
  } catch (err) {
    return res.status(err.statusCode || 500).json({ success: false, message: err.message });
  }
};

const getDriver = async (req, res) => {
  try {
    const driver = await driverService.getDriverById(req.params.id, req.depotFilter);
    return res.status(200).json({ success: true, data: driver });
  } catch (err) {
    return res.status(err.statusCode || 500).json({ success: false, message: err.message });
  }
};

const createDriver = async (req, res) => {
  try {
    const driver = await driverService.createDriver(req.body, req.user);
    return res.status(201).json({ success: true, data: driver });
  } catch (err) {
    return res.status(err.statusCode || 500).json({ success: false, message: err.message });
  }
};

const updateDriver = async (req, res) => {
  try {
    const driver = await driverService.updateDriver(req.params.id, req.body, req.depotFilter);
    return res.status(200).json({ success: true, data: driver });
  } catch (err) {
    return res.status(err.statusCode || 500).json({ success: false, message: err.message });
  }
};

const deleteDriver = async (req, res) => {
  try {
    await driverService.deleteDriver(req.params.id, req.depotFilter);
    return res.status(200).json({ success: true, message: 'Driver deleted' });
  } catch (err) {
    return res.status(err.statusCode || 500).json({ success: false, message: err.message });
  }
};

module.exports = { getDrivers, getDriver, createDriver, updateDriver, deleteDriver };
