const maintenanceService = require('../services/maintenanceService');

const getMaintenanceRecords = async (req, res) => {
  try {
    const records = await maintenanceService.getAllRecords(req.depotFilter);
    return res.status(200).json({ success: true, count: records.length, data: records });
  } catch (err) {
    return res.status(err.statusCode || 500).json({ success: false, message: err.message });
  }
};

const getMaintenanceRecord = async (req, res) => {
  try {
    const record = await maintenanceService.getRecordById(req.params.id, req.depotFilter);
    return res.status(200).json({ success: true, data: record });
  } catch (err) {
    return res.status(err.statusCode || 500).json({ success: false, message: err.message });
  }
};

const createMaintenanceRecord = async (req, res) => {
  try {
    const record = await maintenanceService.createRecord(req.body, req.user);
    return res.status(201).json({ success: true, data: record });
  } catch (err) {
    return res.status(err.statusCode || 500).json({ success: false, message: err.message });
  }
};

const updateMaintenanceRecord = async (req, res) => {
  try {
    const record = await maintenanceService.updateRecord(req.params.id, req.body, req.depotFilter);
    return res.status(200).json({ success: true, data: record });
  } catch (err) {
    return res.status(err.statusCode || 500).json({ success: false, message: err.message });
  }
};

const deleteMaintenanceRecord = async (req, res) => {
  try {
    await maintenanceService.deleteRecord(req.params.id, req.depotFilter);
    return res.status(200).json({ success: true, message: 'Maintenance record deleted' });
  } catch (err) {
    return res.status(err.statusCode || 500).json({ success: false, message: err.message });
  }
};

const getMaintenanceDue = async (req, res) => {
  try {
    const data = await maintenanceService.getBusesDueForMaintenance(req.depotFilter);
    return res.status(200).json({ success: true, count: data.length, data });
  } catch (err) {
    return res.status(err.statusCode || 500).json({ success: false, message: err.message });
  }
};

module.exports = {
  getMaintenanceRecords,
  getMaintenanceRecord,
  createMaintenanceRecord,
  updateMaintenanceRecord,
  deleteMaintenanceRecord,
  getMaintenanceDue,
};
