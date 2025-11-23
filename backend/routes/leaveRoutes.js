const express = require('express');
const { 
    applyLeave, 
    getLeaveHistory, 
    getAllLeaves, 
    updateLeaveStatus 
} = require('../controllers/leaveController');
const { protect } = require('../middleware/auth');
const router = express.Router();

router.post('/apply', protect, applyLeave);
router.get('/history', protect, getLeaveHistory);
router.get('/all', protect, getAllLeaves);
router.put('/:id/status', protect, updateLeaveStatus);

module.exports = router;