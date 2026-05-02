// src/services/channelService.js
import axios from "axios";

const API = "http://localhost:7841/api/channel"; // Update base URL if needed

// Create a new channel
export const createChannel = async (formData, token) => {
  const res = await axios.post(`${API}/createChannel`, formData, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

// Get all channels
export const getAllChannels = async () => {
  const res = await axios.get(`${API}/getAllChannels`);
  return res.data;
};

// Get a channel by ID
export const getChannelById = async (id) => {
  const res = await axios.get(`${API}/getChannelbyId/${id}`);
  return res.data;
};

// Update a channel
export const updateChannel = async (id, updatedData, token) => {
  const res = await axios.put(`${API}/updateChannelById/${id}`, updatedData, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

// Delete a channel
export const deleteChannel = async (id, token) => {
  const res = await axios.delete(`${API}/deleteChannelById/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

// Subscribe to a channel
export const subscribeChannel = async (channelId, token) => {
  const res = await axios.put(`${API}/subscribeChannle/${channelId}`, null, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

// Unsubscribe from a channel
export const unsubscribeChannel = async (channelId, token) => {
  const res = await axios.put(`${API}/unsubscribeChannel/${channelId}`, null, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};
