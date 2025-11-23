import React, { useState } from 'react';
import { leaveAPI } from '../services/api';

const LeaveApplication = ({ user, onLeaveApplied }) => {
    const [formData, setFormData] = useState({
        leaveType: 'casual',
        startDate: '',
        endDate: '',
        reason: ''
    });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');

        try {
            await leaveAPI.applyLeave(formData);
            setMessage('Leave application submitted successfully!');
            setFormData({
                leaveType: 'casual',
                startDate: '',
                endDate: '',
                reason: ''
            });
            onLeaveApplied(); // Refresh leave data
        } catch (error) {
            setMessage(error.response?.data?.message || 'Error applying for leave');
        } finally {
            setLoading(false);
        }
    };

    const calculateDays = () => {
        if (formData.startDate && formData.endDate) {
            const start = new Date(formData.startDate);
            const end = new Date(formData.endDate);
            let days = 0;
            let current = new Date(start);
            
            while (current <= end) {
                const day = current.getDay();
                if (day !== 0 && day !== 6) days++;
                current.setDate(current.getDate() + 1);
            }
            
            return days > 0 ? days : 0;
        }
        return 0;
    };

    return (
        <div style={styles.container}>
            <h3>Apply for Leave</h3>
            {message && (
                <div style={styles.message}>{message}</div>
            )}
            <form onSubmit={handleSubmit} style={styles.form}>
                <div style={styles.formGroup}>
                    <label>Leave Type:</label>
                    <select 
                        name="leaveType" 
                        value={formData.leaveType} 
                        onChange={handleChange}
                        style={styles.select}
                        required
                    >
                        <option value="casual">Casual Leave</option>
                        <option value="medical">Medical Leave</option>
                    </select>
                </div>

                <div style={styles.formGroup}>
                    <label>Start Date:</label>
                    <input
                        type="date"
                        name="startDate"
                        value={formData.startDate}
                        onChange={handleChange}
                        style={styles.input}
                        required
                    />
                </div>

                <div style={styles.formGroup}>
                    <label>End Date:</label>
                    <input
                        type="date"
                        name="endDate"
                        value={formData.endDate}
                        onChange={handleChange}
                        style={styles.input}
                        required
                    />
                </div>

                <div style={styles.formGroup}>
                    <label>Number of Days:</label>
                    <input
                        type="text"
                        value={calculateDays()}
                        style={styles.input}
                        disabled
                    />
                </div>

                <div style={styles.formGroup}>
                    <label>Reason:</label>
                    <textarea
                        name="reason"
                        value={formData.reason}
                        onChange={handleChange}
                        style={styles.textarea}
                        required
                        rows="4"
                    />
                </div>

                <button 
                    type="submit" 
                    disabled={loading}
                    style={styles.button}
                >
                    {loading ? 'Applying...' : 'Apply for Leave'}
                </button>
            </form>
        </div>
    );
};

const styles = {
    container: {
        backgroundColor: 'white',
        padding: '2rem',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        marginBottom: '2rem',
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
    },
    formGroup: {
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
    },
    input: {
        padding: '0.5rem',
        border: '1px solid #ddd',
        borderRadius: '4px',
        fontSize: '1rem',
    },
    select: {
        padding: '0.5rem',
        border: '1px solid #ddd',
        borderRadius: '4px',
        fontSize: '1rem',
    },
    textarea: {
        padding: '0.5rem',
        border: '1px solid #ddd',
        borderRadius: '4px',
        fontSize: '1rem',
        resize: 'vertical',
    },
    button: {
        padding: '0.75rem',
        backgroundColor: '#3498db',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        fontSize: '1rem',
        cursor: 'pointer',
    },
    message: {
        padding: '1rem',
        marginBottom: '1rem',
        borderRadius: '4px',
        backgroundColor: '#d4edda',
        color: '#155724',
        border: '1px solid #c3e6cb',
    },
};

export default LeaveApplication;