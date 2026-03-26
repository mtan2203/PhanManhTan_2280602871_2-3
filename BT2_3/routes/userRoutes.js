const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// Enable / Disable User (đặt trước /:id để tránh bị nhầm là param)
router.post('/enable', userController.enableUser);
router.post('/disable', userController.disableUser);

// CRUD Routes cho User
router.post('/', userController.createUser);
router.get('/', userController.getAllUsers);
router.get('/:id', userController.getUserById);
router.put('/:id', userController.updateUser);
router.delete('/:id', userController.deleteUser);

module.exports = router;
