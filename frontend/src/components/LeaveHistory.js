import React, { useState, useEffect } from 'react';
import { leaveAPI } from '../services/api';

const LeaveHistory = ({ isAdmin }) => {
    const [leaves, setLeaves] = useState([]);
    const [loading, setLoading] = useState(true);

    const loadLeaves = async () => {
        try {
            const response = isAdmin 
                ? await leaveAPI.getAllLeaves()
                : await leaveAPI.getLeaveHistory();
            setLeaves(response.data);
        } catch (error) {
            console.error('Error loading leaves:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadLeaves();
    }, [isAdmin]);

    const updateStatus = async (id, status) => {
        try {
            await leaveAPI.updateLeaveStatus(id, status);
            loadLeaves(); // Reload leaves after status update
        } catch (error) {
            console.error('Error updating status:', error);
        }
    };

    const getStatusStyle = (status) => {
        switch (status) {
            case 'approved':
                return { backgroundColor: '#d4edda', color: '#155724' };
            case 'rejected':
                return { backgroundColor: '#f8d7da', color: '#721c24' };
            default:
                return { backgroundColor: '#fff3cd', color: '#856404' };
        }
    };

    if (loading) {
        return <div>Loading...</div>;
    }

    return (
        <div style={styles.container}>
            <h3>{isAdmin ? 'All Leave Applications' : 'My Leave History'}</h3>
            {leaves.length === 0 ? (
                <div style={styles.noData}>No leave applications found</div>
            ) : (
                <div style={styles.tableContainer}>
                    <table style={styles.table}>
                        <thead>
                            <tr>
                                {isAdmin && <th>Employee</th>}
                                <th>Type</th>
                                <th>Start Date</th>
                                <th>End Date</th>
                                <th>Days</th>
                                <th>Reason</th>
                                <th>Status</th>
                                {isAdmin && <th>Actions</th>}
                            </tr>
                        </thead>
                        <tbody>
                            {leaves.map((leave) => (
                                <tr key={leave._id}>
                                    {isAdmin && (
                                        <td>
                                            {leave.user.name} ({leave.user.employeeId})
                                        </td>
                                    )}
                                    <td style={styles.capitalize}>{leave.leaveType}</td>
                                    <td>{new Date(leave.startDate).toLocaleDateString()}</td>
                                    <td>{new Date(leave.endDate).toLocaleDateString()}</td>
                                    <td>{leave.numberOfDays}</td>
                                    <td>{leave.reason}</td>
                                    <td>
                                        <span 
                                            style={{
                                                ...styles.status,
                                                ...getStatusStyle(leave.status)
                                            }}
                                        >
                                            {leave.status}
                                        </span>
                                    </td>
                                    {isAdmin && leave.status === 'pending' && (
                                        <td>
                                            <button
                                                onClick={() => updateStatus(leave._id, 'approved')}
                                                style={styles.approveBtn}
                                            >
                                                Approve
                                            </button>
                                            <button
                                                onClick={() => updateStatus(leave._id, 'rejected')}
                                                style={styles.rejectBtn}
                                            >
                                                Reject
                                            </button>
                                        </td>
                                    )}
                                    {isAdmin && leave.status !== 'pending' && (
                                        <td>-</td>
                                    )}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

const styles = {
    container: {
        backgroundColor: 'white',
        padding: '2rem',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    },
    tableContainer: {
        overflowX: 'auto',
    },
    table: {
        width: '100%',
        borderCollapse: 'collapse',
    },
    tableTh: {
        padding: '1rem',
        textAlign: 'left',
        borderBottom: '2px solid #dee2e6',
        backgroundColor: '#f8f9fa',
    },
    tableTd: {
        padding: '1rem',
        borderBottom: '1px solid #dee2e6',
    },
    status: {
        padding: '0.25rem 0.5rem',
        borderRadius: '4px',
        fontSize: '0.875rem',
        fontWeight: 'bold',
    },
    capitalize: {
        textTransform: 'capitalize',
    },
    approveBtn: {
        padding: '0.25rem 0.5rem',
        backgroundColor: '#28a745',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        marginRight: '0.5rem',
        cursor: 'pointer',
    },
    rejectBtn: {
        padding: '0.25rem 0.5rem',
        backgroundColor: '#dc3545',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
    },
    noData: {
        textAlign: 'center',
        padding: '2rem',
        color: '#6c757d',
    },
};

// Apply styles to th and td
styles.table = {
    ...styles.table,
    th: styles.tableTh,
    td: styles.tableTd,
};

export default LeaveHistory;