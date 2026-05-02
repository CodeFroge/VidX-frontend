// ============================
// 📁 src/services/storyService.js
// ============================
import api from "../services/axios.js";

export const createStory = async (formData) => {
  const response = await api.post(
    "/stories/uploadStory?folder=stories",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );
  return response.data;
};

export const fetchStories = async () => {
  const res = await api.get("/stories/getStory");
  return res.data;
};

//fect all storyis like
export const fetchAllStoriesPaginated = async (page = 1, limit = 10) => {
  const res = await api.get("/stories/getAllStory", {
    params: { page, limit },
  });
  return res.data;
};

export const fetchMyStories = async () => {
  const res = await api.get("/stories/getMystory");
  return res.data;
};

export const fetchStoryById = async (id) => {
  const res = await api.get(`/stories/getStoryById/${id}`);
  return res.data;
};

export const updateStory = async (id, storyData) => {
  const res = await api.put(`/stories/updateStoryById/${id}`, storyData);
  return res.data;
};

export const deleteStory = async (id) => {
  const res = await api.delete(`/stories/deletetStoryById/${id}`);
  return res.data;
};

// Like a story
export const likeStory = async (id) => {
  const res = await api.put(`/stories/likeStory/${id}`);
  return res.data;
};

// Dislike a story (remove like)
export const dislikeStory = async (id) => {
  const res = await api.put(`/stories/dislikeStory/${id}`);
  return res.data;
};

// Get liked stories
export const fetchLikedStories = async () => {
  const res = await api.get("/stories/likedStroy");
  return res.data;
};

// Get trending stories
export const fetchTrendingStories = async () => {
  const res = await api.get("/stories/trendingStory");
  return res.data;
};

// Search stories
export const searchStories = async (query, page = 1, limit = 20) => {
  const res = await api.get("/stories/searchStory", {
    params: { q: query, page, limit },
  });
  return res.data;
};

// Admin: Get all stories
export const fetchAllStories = async () => {
  const res = await api.get("/stories/allStory");
  return res.data;
};
