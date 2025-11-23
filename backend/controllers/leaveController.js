const Leave = require('../models/Leave');
const User = require('../models/User');

// Apply for leave
const applyLeave = async (req, res) => {
    try {
        const { leaveType, startDate, endDate, reason } = req.body;

        const start = new Date(startDate);
        const end = new Date(endDate);
        
        // Calculate number of days (excluding weekends)
        let numberOfDays = 0;
        let currentDate = new Date(start);
        
        while (currentDate <= end) {
            const dayOfWeek = currentDate.getDay();
            if (dayOfWeek !== 0 && dayOfWeek !== 6) { // Skip Sunday (0) and Saturday (6)
                numberOfDays++;
            }
            currentDate.setDate(currentDate.getDate() + 1);
        }

        // Check leave balance
        const user = await User.findById(req.user._id);
        if (user.leaveBalance[leaveType] < numberOfDays) {
            return res.status(400).json({ 
                message: `Insufficient ${leaveType} leave balance` 
            });
        }

        const leave = await Leave.create({
            user: req.user._id,
            leaveType,
            startDate: start,
            endDate: end,
            reason,
            numberOfDays
        });

        // Update leave balance
        user.leaveBalance[leaveType] -= numberOfDays;
        await user.save();

        const populatedLeave = await Leave.findById(leave._id).populate('user', 'name employeeId');

        res.status(201).json(populatedLeave);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Get user's leave history
const getLeaveHistory = async (req, res) => {
    try {
        const leaves = await Leave.find({ user: req.user._id })
            .sort({ createdAt: -1 })
            .populate('user', 'name employeeId');
        
        res.json(leaves);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Get all leaves (for admin)
const getAllLeaves = async (req, res) => {
    try {
        const leaves = await Leave.find()
            .sort({ createdAt: -1 })
            .populate('user', 'name employeeId department');
        
        res.json(leaves);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Update leave status
const updateLeaveStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const leave = await Leave.findById(req.params.id).populate('user');

        if (!leave) {
            return res.status(404).json({ message: 'Leave not found' });
        }

        // If rejecting an approved leave or vice versa, update balance
        if ((leave.status === 'approved' && status === 'rejected') || 
            (leave.status === 'rejected' && status === 'approved')) {
            
            const user = await User.findById(leave.user._id);
            if (status === 'approved') {
                user.leaveBalance[leave.leaveType] -= leave.numberOfDays;
            } else {
                user.leaveBalance[leave.leaveType] += leave.numberOfDays;
            }
            await user.save();
        }

        leave.status = status;
        await leave.save();

        res.json(leave);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

module.exports = { 
    applyLeave, 
    getLeaveHistory, 
    getAllLeaves, 
    updateLeaveStatus 
};