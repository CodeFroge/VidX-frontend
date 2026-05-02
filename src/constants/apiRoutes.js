const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export const API_ROUTES = {
  AUTH: {
    LOGIN: `${BASE_URL}/auth/login`,
    REGISTER: `${BASE_URL}/auth/register`,
    LOGOUT: `${BASE_URL}/auth/logout`,
    CURRENT_USER: `${BASE_URL}/auth/me`,
  },

  VIDEO: {
    UPLOAD: `${BASE_URL}/videos/upload`,
    ALL: `${BASE_URL}/videos`,
    SINGLE: (id) => `${BASE_URL}/videos/${id}`,
    TRENDING: `${BASE_URL}/videos/trending`,
    SEARCH: (query) => `${BASE_URL}/videos/search?q=${query}`,
    CATEGORY: (category) => `${BASE_URL}/videos/category/${category}`,
  },

  CHANNEL: {
    CREATE: `${BASE_URL}/channels/create`,
    ALL: `${BASE_URL}/channels`,
    SINGLE: (id) => `${BASE_URL}/channels/${id}`,
    SUBSCRIBE: (id) => `${BASE_URL}/channels/${id}/subscribe`,
  },

  COMMENT: {
    ADD: `${BASE_URL}/comments`,
    GET_BY_VIDEO: (videoId) => `${BASE_URL}/comments/video/${videoId}`,
    DELETE: (id) => `${BASE_URL}/comments/${id}`,
  },

  USER: {
    PROFILE: (id) => `${BASE_URL}/users/${id}`,
    LIKED_VIDEOS: `${BASE_URL}/users/liked`,
    HISTORY: `${BASE_URL}/users/history`,
  }
};

export default API_ROUTES;
