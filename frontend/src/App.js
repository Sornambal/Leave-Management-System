import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import LeaveApplication from './components/LeaveApplication';
import LeaveBalance from './components/LeaveBalance';
import LeaveHistory from './components/LeaveHistory';
import Login from './components/Login';
import Register from './components/Register';
import { authAPI } from './services/api';
import './App.css';

function App() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('token');
        const savedUser = localStorage.getItem('user');

        if (token && savedUser) {
            setUser(JSON.parse(savedUser));
            validateToken();
        } else {
            setLoading(false);
        }
    }, []);

    const validateToken = async () => {
        try {
            await authAPI.getProfile();
        } catch (error) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    const handleLogin = (userData) => {
        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
    };

    const handleLogout = () => {
        setUser(null);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    };

    const refreshUserData = async () => {
        try {
            const response = await authAPI.getProfile();
            setUser(response.data);
            localStorage.setItem('user', JSON.stringify(response.data));
        } catch (error) {
            console.error('Error refreshing user data:', error);
        }
    };

    if (loading) {
        return <div>Loading...</div>;
    }

    return (
        <Router>
            <div className="App">
                {user && <Navbar user={user} onLogout={handleLogout} />}
                <main style={styles.main}>
                    <Routes>
                        <Route 
                            path="/login" 
                            element={
                                !user ? (
                                    <Login onLogin={handleLogin} />
                                ) : (
                                    <Navigate to="/dashboard" replace />
                                )
                            } 
                        />
                        <Route 
                            path="/register" 
                            element={
                                !user ? (
                                    <Register onLogin={handleLogin} />
                                ) : (
                                    <Navigate to="/dashboard" replace />
                                )
                            } 
                        />
                        <Route 
                            path="/dashboard" 
                            element={
                                user ? (
                                    <Dashboard 
                                        user={user} 
                                        onLeaveApplied={refreshUserData} 
                                    />
                                ) : (
                                    <Navigate to="/login" replace />
                                )
                            } 
                        />
                        <Route 
                            path="/" 
                            element={
                                <Navigate to={user ? "/dashboard" : "/login"} replace />
                            } 
                        />
                    </Routes>
                </main>
            </div>
        </Router>
    );
}

const Dashboard = ({ user, onLeaveApplied }) => {
    const isAdmin = user.department === 'HR' || user.department === 'Admin';

    return (
        <div style={styles.dashboard}>
            <div style={styles.sidebar}>
                <LeaveBalance user={user} />
            </div>
            <div style={styles.content}>
                {!isAdmin && (
                    <LeaveApplication 
                        user={user} 
                        onLeaveApplied={onLeaveApplied} 
                    />
                )}
                <LeaveHistory isAdmin={isAdmin} />
            </div>
        </div>
    );
};

const styles = {
    main: {
        minHeight: 'calc(100vh - 80px)',
        backgroundColor: '#ecf0f1',
        padding: '2rem',
    },
    dashboard: {
        display: 'grid',
        gridTemplateColumns: '300px 1fr',
        gap: '2rem',
        maxWidth: '1400px',
        margin: '0 auto',
    },
    sidebar: {
        display: 'flex',
        flexDirection: 'column',
        gap: '2rem',
    },
    content: {
        display: 'flex',
        flexDirection: 'column',
        gap: '2rem',
    },
};

export default App;