import api from "./axios";

export const getPlatformStats = async () => {
  const response = await api.get("/admin/stats");
  return response.data;
};

export const getAdminUsers = async (role = "") => {
  const response = await api.get("/admin/users", {
    params: role ? { role } : {},
  });
  return response.data;
};

export const promoteUserToAdmin = async (userId) => {
  const response = await api.put(`/admin/promote/${userId}`);
  return response.data;
};

export const blockUser = async (userId) => {
  const response = await api.delete(`/admin/users/${userId}`);
  return response.data;
};

export const getAdminVideos = async () => {
  const response = await api.get("/admin/videos");
  return response.data;
};

export const deleteAdminVideo = async (videoId) => {
  const response = await api.delete(`/admin/videos/${videoId}`);
  return response.data;
};

export default {
  getPlatformStats,
  getAdminUsers,
  promoteUserToAdmin,
  blockUser,
  getAdminVideos,
  deleteAdminVideo,
};
