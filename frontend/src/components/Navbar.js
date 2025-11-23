import React from 'react';
import { useNavigate } from 'react-router-dom';

const Navbar = ({ user, onLogout }) => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        onLogout();
        navigate('/login');
    };

    return (
        <nav style={styles.navbar}>
            <div style={styles.navBrand}>
                <h2>Leave Management System</h2>
            </div>
            <div style={styles.navItems}>
                {user && (
                    <>
                        <span style={styles.welcome}>
                            Welcome, {user.name} ({user.department})
                        </span>
                        <button onClick={handleLogout} style={styles.logoutBtn}>
                            Logout
                        </button>
                    </>
                )}
            </div>
        </nav>
    );
};

const styles = {
    navbar: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '1rem 2rem',
        backgroundColor: '#2c3e50',
        color: 'white',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    },
    navBrand: {
        fontSize: '1.5rem',
        fontWeight: 'bold',
    },
    navItems: {
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
    },
    welcome: {
        fontSize: '1rem',
    },
    logoutBtn: {
        padding: '0.5rem 1rem',
        backgroundColor: '#e74c3c',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
    },
};

export default Navbar;