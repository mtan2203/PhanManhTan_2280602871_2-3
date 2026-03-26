const User = require('../models/User');

// Create User
exports.createUser = async (req, res) => {
    try {
        const { username, password, email, fullName, avatarUrl, role } = req.body;
        const user = new User({ username, password, email, fullName, avatarUrl, role });
        const savedUser = await user.save();
        res.status(201).json({ success: true, data: savedUser });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ success: false, message: 'Username hoặc email đã tồn tại' });
        }
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get all Users (không lấy những user đã xoá mềm)
exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.find({ isDeleted: false }).populate('role');
        res.status(200).json({ success: true, data: users });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get User by ID
exports.getUserById = async (req, res) => {
    try {
        const user = await User.findOne({ _id: req.params.id, isDeleted: false }).populate('role');
        if (!user) {
            return res.status(404).json({ success: false, message: 'Không tìm thấy user' });
        }
        res.status(200).json({ success: true, data: user });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Update User
exports.updateUser = async (req, res) => {
    try {
        const { username, password, email, fullName, avatarUrl, role } = req.body;
        const user = await User.findOneAndUpdate(
            { _id: req.params.id, isDeleted: false },
            { username, password, email, fullName, avatarUrl, role },
            { new: true, runValidators: true }
        ).populate('role');
        if (!user) {
            return res.status(404).json({ success: false, message: 'Không tìm thấy user' });
        }
        res.status(200).json({ success: true, data: user });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ success: false, message: 'Username hoặc email đã tồn tại' });
        }
        res.status(500).json({ success: false, message: error.message });
    }
};

// Soft Delete User
exports.deleteUser = async (req, res) => {
    try {
        const user = await User.findOneAndUpdate(
            { _id: req.params.id, isDeleted: false },
            { isDeleted: true },
            { new: true }
        );
        if (!user) {
            return res.status(404).json({ success: false, message: 'Không tìm thấy user' });
        }
        res.status(200).json({ success: true, message: 'Xoá user thành công (soft delete)' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// POST /enable - Chuyển status về true nếu email và username đúng
exports.enableUser = async (req, res) => {
    try {
        const { email, username } = req.body;
        if (!email || !username) {
            return res.status(400).json({ success: false, message: 'Vui lòng cung cấp email và username' });
        }

        const user = await User.findOne({ email, username, isDeleted: false });
        if (!user) {
            return res.status(404).json({ success: false, message: 'Thông tin email hoặc username không đúng' });
        }

        user.status = true;
        await user.save();
        res.status(200).json({ success: true, message: 'Đã kích hoạt user thành công', data: user });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// POST /disable - Chuyển status về false nếu email và username đúng
exports.disableUser = async (req, res) => {
    try {
        const { email, username } = req.body;
        if (!email || !username) {
            return res.status(400).json({ success: false, message: 'Vui lòng cung cấp email và username' });
        }

        const user = await User.findOne({ email, username, isDeleted: false });
        if (!user) {
            return res.status(404).json({ success: false, message: 'Thông tin email hoặc username không đúng' });
        }

        user.status = false;
        await user.save();
        res.status(200).json({ success: true, message: 'Đã vô hiệu hoá user thành công', data: user });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
