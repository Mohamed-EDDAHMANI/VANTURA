import apiClient from './axiosClient';

const authService = {
    login: async (credentials) => {
        // credentials: { username: '...', password: '...' }
        const response = await apiClient.post('/auth/login', credentials);
        return response.data; // Expecting { token, user: { ... } } or similar
    },
    register: async (userData) => {
        // userData: { firstName, lastName, email, password, role }
        const response = await apiClient.post('/auth/register', userData);
        return response.data;
    },
};

export default authService;
