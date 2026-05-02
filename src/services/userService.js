import api from "./axios";

// Get current user profile
export const getMyProfile = async () => {
  const response = await api.get("/users/me");
  return response.data;
};

// Update user profile (use /users route which stores avatar and full URL)
export const updateProfile = async (data) => {
  // do not manually set content-type; axios will add boundary automatically
  const res = await api.put("/users/updateProfile", data);
  return res.data;
};


// Get user channel by ID
export const getUserChannel = async (userId) => {
  const response = await api.get(`/users/${userId}`);
  return response.data;
};

// Subscribe to a user
export const subscribeToUser = async (userId) => {
  const response = await api.post(`/users/${userId}/subscribe`);
  return response.data;
};

// Unsubscribe from a user
export const unsubscribeFromUser = async (userId) => {
  const response = await api.delete(`/users/${userId}/unsubscribe`);
  return response.data;
};

// Get user's liked videos
export const getLikedVideos = async () => {
  const response = await api.get("/users/liked");
  return response.data;
};

// Get user's watch history
export const getWatchHistory = async () => {
  const response = await api.get("/users/history");
  return response.data;
};

// Remove one video from watch history
export const removeFromWatchHistory = async (videoId) => {
  const response = await api.delete(`/users/history/${videoId}`);
  return response.data;
};

// Clear watch history
export const clearWatchHistory = async () => {
  const response = await api.delete("/users/history");
  return response.data;
};

// Delete user account
export const deleteAccount = async () => {
  const response = await api.delete("/users/delete");
  return response.data;
};

// Upload user avatar
export const uploadAvatar = async (formData) => {
  const response = await api.put("/users/avatar", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data;
};
// Get all content (videos + stories) uploaded by a user
export const getUserContent = async (userId) => {
  const response = await api.get(`/users/getUserUploadedContent/${userId}`);
  return response.data;
};

export default {
  getMyProfile,
  updateProfile,
  getUserChannel,
  subscribeToUser,
  unsubscribeFromUser,
  getLikedVideos,
  getWatchHistory,
  removeFromWatchHistory,
  clearWatchHistory,
  deleteAccount,
  uploadAvatar,
  getUserContent,
};
