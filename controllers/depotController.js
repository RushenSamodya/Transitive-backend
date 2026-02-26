const depotService = require('../services/depotService');

const getDepots = async (req, res) => {
  try {
    const depots = await depotService.getAllDepots();
    return res.status(200).json({ success: true, count: depots.length, data: depots });
  } catch (err) {
    return res.status(err.statusCode || 500).json({ success: false, message: err.message });
  }
};

const getDepot = async (req, res) => {
  try {
    const depot = await depotService.getDepotById(req.params.id);
    return res.status(200).json({ success: true, data: depot });
  } catch (err) {
    return res.status(err.statusCode || 500).json({ success: false, message: err.message });
  }
};

const createDepot = async (req, res) => {
  try {
    const depot = await depotService.createDepot(req.body);
    return res.status(201).json({ success: true, data: depot });
  } catch (err) {
    return res.status(err.statusCode || 500).json({ success: false, message: err.message });
  }
};

const updateDepot = async (req, res) => {
  try {
    const depot = await depotService.updateDepot(req.params.id, req.body);
    return res.status(200).json({ success: true, data: depot });
  } catch (err) {
    return res.status(err.statusCode || 500).json({ success: false, message: err.message });
  }
};

const deleteDepot = async (req, res) => {
  try {
    await depotService.deleteDepot(req.params.id);
    return res.status(200).json({ success: true, message: 'Depot deleted' });
  } catch (err) {
    return res.status(err.statusCode || 500).json({ success: false, message: err.message });
  }
};

module.exports = { getDepots, getDepot, createDepot, updateDepot, deleteDepot };
