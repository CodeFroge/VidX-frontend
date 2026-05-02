// src/services/commentService.js
import api from "./axios";

// ✅ Get comments for a video or story
export const getComments = async (targetType, targetId) => {
  const response = await api.get(`/comments/getVideoComment/${targetId}`, {
    params: { targetType }, // Optional if backend handles it
  });
  return response.data;
};

// ✅ Add a new comment (for video or story)
export const addComment = async (targetId, content, parentCommentId = null) => {
  const token = localStorage.getItem("token"); // or wherever your token is stored
  console.log("Token:", token);
  const response = await api.post(
    `/comments/addComment/${targetId}`,
    {
      content,
      parentCommentId,
    },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

// ✅ Update a comment
// commentService.js
export const updateComment = async (commentId, text) => {
  try {
    const response = await api.put(`/comments/updateComment/${commentId}`, {
      text,
    });
    return response.data;
  } catch (error) {
    console.error("Update comment failed", error); // 👈 log this
    throw error;
  }
};

// ✅ Delete a comment
export const deleteComment = async (targetId) => {
  const response = await api.delete(`/comments/deleteComment/${targetId}`);
  return response.data;
};

// ✅ Like a comment (via Like API)
export const likeComment = async (commentId) => {
  const response = await api.post(`/likes/toggleLikeDislike`, {
    targetType: "Comment",
    targetId: commentId,
    type: "like",
  });
  return response.data;
};

// ✅ Dislike a comment (via Like API)
export const dislikeComment = async (commentId) => {
  const response = await api.post(`/likes/toggleLikeDislike`, {
    targetType: "Comment",
    targetId: commentId,
    type: "dislike",
  });
  return response.data;
};

export default {
  getComments,
  addComment,
  updateComment,
  deleteComment,
  likeComment,
  dislikeComment,
};
