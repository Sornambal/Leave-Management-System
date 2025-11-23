const User = require('../models/User');
const generateToken = require('../utils/generateToken');

// Register user
const registerUser = async (req, res) => {
    try {
        const { name, email, password, employeeId, department } = req.body;

        const userExists = await User.findOne({ 
            $or: [{ email }, { employeeId }] 
        });

        if (userExists) {
            return res.status(400).json({ 
                message: 'User already exists with this email or employee ID' 
            });
        }

        const user = await User.create({
            name,
            email,
            password,
            employeeId,
            department
        });

        if (user) {
            res.status(201).json({
                _id: user._id,
                name: user.name,
                email: user.email,
                employeeId: user.employeeId,
                department: user.department,
                leaveBalance: user.leaveBalance,
                token: generateToken(user._id)
            });
        }
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Login user
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (user && (await user.matchPassword(password))) {
            res.json({
                _id: user._id,
                name: user.name,
                email: user.email,
                employeeId: user.employeeId,
                department: user.department,
                leaveBalance: user.leaveBalance,
                token: generateToken(user._id)
            });
        } else {
            res.status(401).json({ message: 'Invalid email or password' });
        }
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Get user profile
const getUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        
        if (user) {
            res.json({
                _id: user._id,
                name: user.name,
                email: user.email,
                employeeId: user.employeeId,
                department: user.department,
                leaveBalance: user.leaveBalance
            });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

module.exports = { registerUser, loginUser, getUserProfile };