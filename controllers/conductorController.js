const conductorService = require('../services/conductorService');

const getConductors = async (req, res) => {
  try {
    const conductors = await conductorService.getAllConductors(req.depotFilter);
    return res.status(200).json({ success: true, count: conductors.length, data: conductors });
  } catch (err) {
    return res.status(err.statusCode || 500).json({ success: false, message: err.message });
  }
};

const getConductor = async (req, res) => {
  try {
    const conductor = await conductorService.getConductorById(req.params.id, req.depotFilter);
    return res.status(200).json({ success: true, data: conductor });
  } catch (err) {
    return res.status(err.statusCode || 500).json({ success: false, message: err.message });
  }
};

const createConductor = async (req, res) => {
  try {
    const conductor = await conductorService.createConductor(req.body, req.user);
    return res.status(201).json({ success: true, data: conductor });
  } catch (err) {
    return res.status(err.statusCode || 500).json({ success: false, message: err.message });
  }
};

const updateConductor = async (req, res) => {
  try {
    const conductor = await conductorService.updateConductor(req.params.id, req.body, req.depotFilter);
    return res.status(200).json({ success: true, data: conductor });
  } catch (err) {
    return res.status(err.statusCode || 500).json({ success: false, message: err.message });
  }
};

const deleteConductor = async (req, res) => {
  try {
    await conductorService.deleteConductor(req.params.id, req.depotFilter);
    return res.status(200).json({ success: true, message: 'Conductor deleted' });
  } catch (err) {
    return res.status(err.statusCode || 500).json({ success: false, message: err.message });
  }
};

module.exports = { getConductors, getConductor, createConductor, updateConductor, deleteConductor };
