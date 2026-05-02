// src/services/uploadService.js
import api from "../services/axios";

// Upload a new video
export const uploadVideo = async (formData, onUploadProgress) => {
  const response = await api.post("/videos/uploadVideo", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
    onUploadProgress,
  });
  return response.data;
};

// Upload a thumbnail for a specific video
export const uploadThumbnail = async (videoId, thumbnail) => {
  const formData = new FormData();
  formData.append("thumbnail", thumbnail);

  const response = await api.post(`/videos/${videoId}/thumbnail`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
};

// Get all videos
export const getAllVideos = async () => {
  const response = await api.get("/videos/getAllVideo");
  return response.data;
};

// Get a single video by ID
export const getVideoById = async (videoId) => {
  const response = await api.get(`/videos/getVideoById/${videoId}`);
  return response.data;
};

// Update a video by ID
export const updateVideo = async (videoId, updatedData) => {
  const response = await api.put(`/videos/updateVideo/${videoId}`, updatedData);
  return response.data;
};

// Delete a video by ID
export const deleteVideo = async (videoId) => {
  const response = await api.delete(`/videos/deleteVideo/${videoId}`);
  return response.data;
};

// Get videos from subscribed channels (subscription feed)
export const getSubscriptionFeed = async (params = {}) => {
  const response = await api.get("/videos/subscriptions", { params });
  return response.data;
};
