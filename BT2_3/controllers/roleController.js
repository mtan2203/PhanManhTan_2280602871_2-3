const Role = require('../models/Role');

// Create Role
exports.createRole = async (req, res) => {
    try {
        const { name, description } = req.body;
        const role = new Role({ name, description });
        const savedRole = await role.save();
        res.status(201).json({ success: true, data: savedRole });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ success: false, message: 'Tên role đã tồn tại' });
        }
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get all Roles (không lấy những role đã xoá mềm)
exports.getAllRoles = async (req, res) => {
    try {
        const roles = await Role.find({ isDeleted: false });
        res.status(200).json({ success: true, data: roles });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get Role by ID
exports.getRoleById = async (req, res) => {
    try {
        const role = await Role.findOne({ _id: req.params.id, isDeleted: false });
        if (!role) {
            return res.status(404).json({ success: false, message: 'Không tìm thấy role' });
        }
        res.status(200).json({ success: true, data: role });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Update Role
exports.updateRole = async (req, res) => {
    try {
        const { name, description } = req.body;
        const role = await Role.findOneAndUpdate(
            { _id: req.params.id, isDeleted: false },
            { name, description },
            { new: true, runValidators: true }
        );
        if (!role) {
            return res.status(404).json({ success: false, message: 'Không tìm thấy role' });
        }
        res.status(200).json({ success: true, data: role });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ success: false, message: 'Tên role đã tồn tại' });
        }
        res.status(500).json({ success: false, message: error.message });
    }
};

// Soft Delete Role
exports.deleteRole = async (req, res) => {
    try {
        const role = await Role.findOneAndUpdate(
            { _id: req.params.id, isDeleted: false },
            { isDeleted: true },
            { new: true }
        );
        if (!role) {
            return res.status(404).json({ success: false, message: 'Không tìm thấy role' });
        }
        res.status(200).json({ success: true, message: 'Xoá role thành công (soft delete)' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
