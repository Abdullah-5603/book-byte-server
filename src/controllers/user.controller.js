const User = require("../database/models/User");

exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.findAll();
        res.json({ success: true, users });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false });
    }
};

exports.createUser = async (req, res) => {
    try {
        const user = await User.create(req.body);
        res.json({ success: true, user });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false });
    }
};
