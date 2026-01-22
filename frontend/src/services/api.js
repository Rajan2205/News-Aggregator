/**
 * API Service
 * Handles all HTTP requests to the backend
 */

import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add interceptor to attach JWT token to all requests
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle token expiry
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 403 || error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ===================== AUTH ENDPOINTS =====================

export const authService = {
  register: (data) => apiClient.post('/auth/register', data),
  login: (data) => apiClient.post('/auth/login', data),
  getProfile: () => apiClient.get('/auth/me'),
};

// ===================== NEWS ENDPOINTS =====================

export const newsService = {
  getPersonalizedNews: (page = 1, language = 'en') => {
    const lang = language?.split('-')[0] || 'en'; // Convert en-US to en
    return apiClient.get(`/news/personalized?page=${page}&language=${lang}`);
  },
  getNewsByCategory: (category, language = 'en', page = 1) => {
    const lang = language?.split('-')[0] || 'en'; // Convert en-US to en
    return apiClient.get(`/news/category/${category}?language=${lang}&page=${page}`);
  },
  searchNews: (query, language = 'en', page = 1) => {
    const lang = language?.split('-')[0] || 'en'; // Convert en-US to en
    return apiClient.get(`/news/search?q=${query}&language=${lang}&page=${page}`);
  },
  saveArticle: (data) => apiClient.post('/news/save', data),
  getSavedArticles: (page = 1, limit = 20) =>
    apiClient.get(`/news/saved?page=${page}&limit=${limit}`),
  removeSavedArticle: (articleId) => apiClient.delete(`/news/saved/${articleId}`),
};

// ===================== PREFERENCES ENDPOINTS =====================

export const preferencesService = {
  getPreferences: () => apiClient.get('/preferences'),
  updatePreferences: (data) => apiClient.put('/preferences', data),
};

// ===================== ADMIN ENDPOINTS =====================

export const adminService = {
  getStats: () => apiClient.get('/admin/stats'),
};

export default apiClient;
