const User = require('../models/User');
const Depot = require('../models/Depot');

const notFound = () => {
  const err = new Error('User not found');
  err.statusCode = 404;
  return err;
};

const getAllUsers = async () =>
  User.find().populate('depotId', 'name city');

const getUserById = async (id) => {
  const user = await User.findById(id).populate('depotId', 'name city');
  if (!user) throw notFound();
  return user;
};

const updateUser = async (id, data) => {
  const { name, email, role, depotId } = data;

  // If a new depotId is being assigned, sync depot.managerId
  if (depotId !== undefined) {
    const existing = await User.findById(id);
    if (!existing) throw notFound();

    const oldDepotId = existing.depotId?.toString();
    const newDepotId = depotId?.toString();

    // Clear managerId on the old depot if it pointed to this user
    if (oldDepotId && oldDepotId !== newDepotId) {
      await Depot.findOneAndUpdate(
        { _id: oldDepotId, managerId: id },
        { managerId: null }
      );
    }

    // Set managerId on the new depot
    if (newDepotId) {
      await Depot.findByIdAndUpdate(newDepotId, { managerId: id });
    }
  }

  const user = await User.findByIdAndUpdate(
    id,
    { name, email, role, depotId },
    { new: true, runValidators: true }
  );
  if (!user) throw notFound();
  return user;
};

const deleteUser = async (id) => {
  const user = await User.findByIdAndDelete(id);
  if (!user) throw notFound();
};

module.exports = { getAllUsers, getUserById, updateUser, deleteUser };
