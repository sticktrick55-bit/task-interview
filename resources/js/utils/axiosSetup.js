import axios from 'axios';

// Configure axios defaults
axios.defaults.withCredentials = true;
axios.defaults.timeout = 10000; // 10 second timeout

// Add request interceptor to handle CSRF token
axios.interceptors.request.use(
    (config) => {
        const token = document.head.querySelector('meta[name="csrf-token"]');
        if (token) {
            config.headers['X-CSRF-TOKEN'] = token.content;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Add response interceptor for better error handling
axios.interceptors.response.use(
    (response) => response,
    (error) => {
        // Handle 419 CSRF token mismatch
        if (error.response?.status === 419) {
            console.warn('CSRF token expired, redirecting to login...');
            window.location.href = '/login';
        }
        
        // Handle 401 Unauthorized
        if (error.response?.status === 401) {
            console.warn('Unauthorized, redirecting to login...');
            window.location.href = '/login';
        }
        
        return Promise.reject(error);
    }
);

export default axios;
