import axios from 'axios';

// Create an Axios instance
const axiosClient = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api/v1',
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 10000,
});

// Request Interceptor
axiosClient.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response Interceptor
axiosClient.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        const { response } = error;

        if (response) {
            // Handle 401 Unauthorized
            if (response.status === 401) {
                console.error('Unauthorized access. Redirecting to login...');
                // Optional: clear auth data
                localStorage.removeItem('token');
                // Optional: Force redirect
                // window.location.href = '/'; 
            }

            // Handle 403 Forbidden
            if (response.status === 403) {
                console.error('Access denied.');
            }

            // Handle 500 Server Error
            if (response.status === 500) {
                console.error('Server error. Please try again later.');
            }
        } else if (error.request) {
            // The request was made but no response was received
            console.error('No response received from server.');
        } else {
            // Something happened in setting up the request that triggered an Error
            console.error('Error configuring request:', error.message);
        }

        return Promise.reject(error);
    }
);

export default axiosClient;
