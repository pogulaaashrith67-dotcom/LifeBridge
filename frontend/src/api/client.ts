import axios from 'axios';

export const api = axios.create({
  baseURL: '/api',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Interceptor to inject bearer token if stored in sessionStorage for fallback
api.interceptors.request.use((config) => {
  const token = sessionStorage.getItem('lb_auth_token');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Interceptor to handle global errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Return structured error message if provided by backend
    const message = error.response?.data?.message || error.message || 'An unexpected error occurred.';
    return Promise.reject(new Error(message));
  }
);
