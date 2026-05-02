// src/services/likeService.js
import api from "./axios";

// Toggle Like or Dislike
export const toggleLikeDislike = async ({ targetType, targetId, type }) => {
  const res = await api.post("/likes/toggleLikeDislike", {
    targetType,
    targetId,
    type,
  });
  return res.data;
};

// Get Like/Dislike count
export const getLikesDislikesCount = async (targetType, targetId) => {
  const res = await api.get(`/likes/getLikesDislikesCount/${targetType}/${targetId}`);
  return res.data;
};

// Get User Like Status
export const getUserLikeStatus = async (targetType, targetId) => {
  const res = await api.get(`/likes/getUserLikeStatus/${targetType}/${targetId}`);
  return res.data;
};
