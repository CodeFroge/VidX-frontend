// src/api/axios.js
import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  withCredentials: true, // For sending cookies if needed
});

// Add interceptor to attach token if exists
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  // Only set Content-Type for non-FormData requests
  if (!(config.data instanceof FormData)) {
    config.headers['Content-Type'] = 'application/json';
  }
  return config;
});

// Add response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    console.log("✅ API Response successful:", response.config.url, response.status);
    return response;
  },
  (error) => {
    const errorUrl = error.config?.url || 'unknown';
    const status = error.response?.status || 'unknown';

    console.error("❌ API Error:", {
      url: errorUrl,
      status: status,
      message: error.message,
      response: error.response?.data
    });

    // Only redirect to login if:
    // 1. Status is 401 (Unauthorized)
    // 2. AND it's not a public endpoint
    const publicEndpoints = [
      '/videos/getAllVideo',
      '/videos/getTrendingVideo',
      '/videos/getVideosBycategory',
      '/videos/searchVideo',
      '/stories',
      '/channel'
    ];

    const isPublicEndpoint = publicEndpoints.some(endpoint => errorUrl.includes(endpoint));

    if (error.response?.status === 401 && !isPublicEndpoint) {
      // Token expired or invalid on protected endpoint
      console.warn("⚠️ Redirecting to login - 401 on protected endpoint");
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }

    return Promise.reject(error);
  }
);

export default api;
