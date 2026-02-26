const scheduleService = require('../services/scheduleService');

const getSchedules = async (req, res) => {
  try {
    const schedules = await scheduleService.getAllSchedules(req.depotFilter);
    return res.status(200).json({ success: true, count: schedules.length, data: schedules });
  } catch (err) {
    return res.status(err.statusCode || 500).json({ success: false, message: err.message });
  }
};

const getSchedule = async (req, res) => {
  try {
    const schedule = await scheduleService.getScheduleById(req.params.id, req.depotFilter);
    return res.status(200).json({ success: true, data: schedule });
  } catch (err) {
    return res.status(err.statusCode || 500).json({ success: false, message: err.message });
  }
};

const getFlaggedSchedules = async (req, res) => {
  try {
    const schedules = await scheduleService.getFlaggedSchedules(req.depotFilter);
    return res.status(200).json({ success: true, count: schedules.length, data: schedules });
  } catch (err) {
    return res.status(err.statusCode || 500).json({ success: false, message: err.message });
  }
};

const createSchedule = async (req, res) => {
  try {
    const schedule = await scheduleService.createSchedule(req.body, req.user);
    return res.status(201).json({ success: true, data: schedule });
  } catch (err) {
    return res.status(err.statusCode || 500).json({
      success: false,
      message: err.message,
      ...(err.conflicts && { conflicts: err.conflicts }),
    });
  }
};

const updateSchedule = async (req, res) => {
  try {
    const schedule = await scheduleService.updateSchedule(req.params.id, req.body, req.depotFilter);
    return res.status(200).json({ success: true, data: schedule });
  } catch (err) {
    return res.status(err.statusCode || 500).json({
      success: false,
      message: err.message,
      ...(err.conflicts && { conflicts: err.conflicts }),
    });
  }
};

const deleteSchedule = async (req, res) => {
  try {
    await scheduleService.deleteSchedule(req.params.id, req.depotFilter);
    return res.status(200).json({ success: true, message: 'Schedule deleted' });
  } catch (err) {
    return res.status(err.statusCode || 500).json({ success: false, message: err.message });
  }
};

module.exports = { getSchedules, getSchedule, getFlaggedSchedules, createSchedule, updateSchedule, deleteSchedule };
