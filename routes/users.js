const express = require('express');
const { getUsers, getUser, updateUser, deleteUser } = require('../controllers/userController');
const { protect, adminOnly } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { updateUserRules } = require('../validators/userValidator');

const router = express.Router();

router.use(protect, adminOnly);

router.get('/', getUsers);
router.get('/:id', getUser);
router.put('/:id', updateUserRules, validate, updateUser);
router.delete('/:id', deleteUser);

module.exports = router;
