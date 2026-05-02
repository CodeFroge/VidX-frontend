// Save token to localStorage
export const saveToken = (token) => {
  localStorage.setItem('authToken', token);
};

// Retrieve token from localStorage
export const getToken = () => {
  return localStorage.getItem('authToken');
};

// Remove token
export const clearToken = () => {
  localStorage.removeItem('authToken');
};

// Check if user is authenticated
export const isAuthenticated = () => {
  return !!localStorage.getItem('authToken');
};
