import axios from 'axios';

/**
 * Resolves the base URL for API requests.
 * - When VITE_API_URL is unset/empty: defaults to '/api' (handled by Vite dev proxy in development).
 * - When VITE_API_URL is provided (e.g. 'https://lifebridge-backend.onrender.com'):
 *   ensures the URL properly points to the '/api' prefix without duplicate slashes.
 */
const getApiBaseUrl = (): string => {
  const envUrl = import.meta.env.VITE_API_URL;
  if (!envUrl || typeof envUrl !== 'string' || envUrl.trim() === '') {
    return '/api';
  }

  const clean = envUrl.trim().replace(/\/+$/, '');
  return clean.endsWith('/api') ? clean : `${clean}/api`;
};

export const api = axios.create({
  baseURL: getApiBaseUrl(),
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
