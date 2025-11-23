import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL;

const api = axios.create({
    baseURL: API_URL,
});

// Add token to requests
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const authAPI = {
    login: (email, password) => api.post('/users/login', { email, password }),
    register: (userData) => api.post('/users/register', userData),
    getProfile: () => api.get('/users/profile'),
};

export const leaveAPI = {
    applyLeave: (leaveData) => api.post('/leaves/apply', leaveData),
    getLeaveHistory: () => api.get('/leaves/history'),
    getAllLeaves: () => api.get('/leaves/all'),
    updateLeaveStatus: (id, status) => api.put(`/leaves/${id}/status`, { status }),
};

export default api;