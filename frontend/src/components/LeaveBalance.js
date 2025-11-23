import React from 'react';

const LeaveBalance = ({ user }) => {
    if (!user) return null;

    return (
        <div style={styles.container}>
            <h3>Leave Balance</h3>
            <div style={styles.balanceGrid}>
                <div style={styles.balanceItem}>
                    <div style={styles.balanceType}>Casual Leave</div>
                    <div style={styles.balanceCount}>{user.leaveBalance.casual} days</div>
                </div>
                <div style={styles.balanceItem}>
                    <div style={styles.balanceType}>Medical Leave</div>
                    <div style={styles.balanceCount}>{user.leaveBalance.medical} days</div>
                </div>
                <div style={styles.balanceItem}>
                    <div style={styles.balanceType}>Total Available</div>
                    <div style={styles.balanceCount}>
                        {user.leaveBalance.casual + user.leaveBalance.medical} days
                    </div>
                </div>
            </div>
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
    balanceGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '1rem',
    },
    balanceItem: {
        textAlign: 'center',
        padding: '1.5rem',
        backgroundColor: '#f8f9fa',
        borderRadius: '8px',
        border: '1px solid #e9ecef',
    },
    balanceType: {
        fontSize: '1rem',
        color: '#6c757d',
        marginBottom: '0.5rem',
    },
    balanceCount: {
        fontSize: '2rem',
        fontWeight: 'bold',
        color: '#2c3e50',
    },
};

export default LeaveBalance;