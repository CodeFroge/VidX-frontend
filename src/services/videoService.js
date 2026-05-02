import api from "./axios";

// Video CRUD operations
export const uploadVideo = async (formData) => {
  // let axios automatically set multipart boundary
  const response = await api.post("/videos/uploadVideo", formData);
  return response.data;
};

export const getAllVideos = async (params = {}) => {
  try {
    const response = await api.get("/videos/getAllVideo", { params });
    console.log("📊 Raw API Response:", response);

    // Ensure the response has the expected structure
    if (!response.data) {
      console.error("❌ Response has no data property:", response);
      throw new Error("Invalid API response: no data");
    }

    // If the response is an array (videos returned directly instead of wrapped)
    if (Array.isArray(response.data)) {
      console.warn("⚠️ API returned array directly, wrapping it...");
      return { videos: response.data, pagination: {} };
    }

    // If the response doesn't have videos property, it might be an error or unexpected structure
    if (!response.data.videos && !Array.isArray(response.data)) {
      console.error("❌ Response doesn't have videos property:", response.data);
      throw new Error("Invalid API response: no videos property");
    }

    return response.data;
  } catch (error) {
    console.error("🔴 getAllVideos error:", error);
    console.error("Error details:", {
      message: error.message,
      response: error.response?.data,
      status: error.response?.status
    });
    throw error;
  }
};

export const getVideoById = async (videoId) => {
  const response = await api.get(`/videos/getVideoById/${videoId}`);
  return response.data;
};

export const updateVideo = async (videoId, formData) => {
  const response = await api.put(`/videos/updateVideo/${videoId}`, formData);
  return response.data;
};

export const deleteVideo = async (videoId) => {
  const response = await api.delete(`/videos/deleteVideo/${videoId}`);
  return response.data;
};

export const getMyVideos = async () => {
  const response = await api.get("/videos/MyVideos");
  return response.data;
};

// Video engagement
export const likeVideo = async (videoId) => {
  const response = await api.post("/likes", {
    targetType: "Video",
    targetId: videoId,
    type: "like",
  });
  return response.data;
};

export const dislikeVideo = async (videoId) => {
  const response = await api.post("/likes", {
    targetType: "Video",
    targetId: videoId,
    type: "dislike",
  });
  return response.data;
};

// Video discovery
export const getTrendingVideos = async () => {
  const response = await api.get("/videos/getTrendingVideo");
  return response.data;
};

export const getVideosByCategory = async (category) => {
  const response = await api.get(`/videos/getVideosBycategory/${category}`);
  return response.data;
};

export const searchVideos = async (query) => {
  const response = await api.get(
    `/videos/searchVideo?q=${encodeURIComponent(query)}`
  );
  return response.data;
};

// Video analytics
export const incrementViews = async (videoId) => {
  const response = await api.post(`/videos/incrementViews/${videoId}`);
  return response.data;
};

export const incrementShares = async (videoId) => {
  const response = await api.post(`/videos/incrementShares/${videoId}`);
  return response.data;
};

// Story-specific operations
export const uploadStory = async (formData) => {
  const response = await api.post("/videos/story", formData);
  return response.data;
};

export const getStories = async () => {
  const response = await api.get("/videos/getStories");
  return response.data;
};

export default {
  uploadVideo,
  getAllVideos,
  getVideoById,
  updateVideo,
  deleteVideo,
  getMyVideos,
  likeVideo,
  dislikeVideo,
  getTrendingVideos,
  getVideosByCategory,
  searchVideos,
  incrementViews,
  incrementShares,
  uploadStory,
  getStories,
};
