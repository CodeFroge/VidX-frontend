// src/services/authService.js
import api from "./axios";

const register = async (userData) => {
  const res = await api.post("/auth/register", userData);
  if (res.data?.token) {
    localStorage.setItem("token", res.data.token);
    localStorage.setItem("user", JSON.stringify(res.data.user));
  }
  return res.data;
};

const verifyOTP = async (email, otp) => {
  const res = await api.post("/auth/verify-otp", { email, otp });
  if (res.data?.token) {
    localStorage.setItem("token", res.data.token);
    localStorage.setItem("user", JSON.stringify(res.data.user));
  }
  return res.data;
};

const resendOTP = async (email) => {
  const res = await api.post("/auth/resend-otp", { email });
  return res.data;
};

const login = async (credentials) => {
  const res = await api.post("/auth/login", credentials);
  console.log("API RESPONSE", res.data);
  if (res.data?.token) {
    localStorage.setItem("token", res.data.token);
    localStorage.setItem("user", JSON.stringify(res.data.user));
  }
  return res.data;
};

const googleAuth = async (credential) => {
  const res = await api.post("/auth/google", { credential });
  if (res.data?.token) {
    localStorage.setItem("token", res.data.token);
    localStorage.setItem("user", JSON.stringify(res.data.user));
  }
  return res.data;
};

const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};

const getProfile = async () => {
  // axios interceptor already adds the bearer token
  const res = await api.get("/auth/profile");
  return res.data;
};

const updateProfile = async (profileData) => {
  const res = await api.put("/auth/profile", profileData);
  return res.data;
};

const getAllUsers = async () => {
  const res = await api.get("/auth/users");
  return res.data;
};

const deleteUser = async (userId) => {
  const res = await api.delete(`/auth/users/${userId}`);
  return res.data;
};

const updateUserRole = async (userId, role) => {
  const res = await api.put(`/auth/users/${userId}/role`, { role });
  return res.data;
};

export const authService = {
  register,
  verifyOTP,
  resendOTP,
  login,
  googleAuth,
  logout,
  getProfile,
  updateProfile,
  getAllUsers,
  deleteUser,
  updateUserRole,
};
