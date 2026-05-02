import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

import { formatDate } from "../../utils/formatDate";
import { deleteComment, updateComment } from "../../services/commentService";
import {
  getLikesDislikesCount,
  getUserLikeStatus,
  toggleLikeDislike,
} from "../../services/likeService";
import "../../styles/comment/Comment.css";

const Comment = ({ comment, onDeleted, onUpdated }) => {
  if (!comment) return null;

  const { user } = useSelector((state) => state.auth);
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(comment.text || "");
  const [localText, setLocalText] = useState(comment.text || "");
  const [isLiked, setIsLiked] = useState(false);
  const [isDisliked, setIsDisliked] = useState(false);
  const [likesCount, setLikesCount] = useState(0);
  const [dislikesCount, setDislikesCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const { _id, createdAt, isEdited, author } = comment;

  const commentAuthor = author?.username || "Unknown User";
  const commentAvatar = author?.avatar || "https://via.placeholder.com/40";
  const commentDate = formatDate(createdAt);
  const isOwner = user && user._id === author?._id;

  const loadReactionMeta = async () => {
    try {
      const [countData, status] = await Promise.all([
        getLikesDislikesCount("Comment", _id),
        user
          ? getUserLikeStatus("Comment", _id)
          : Promise.resolve({ type: null }),
      ]);

      setLikesCount(countData?.likes || 0);
      setDislikesCount(countData?.dislikes || 0);
      setIsLiked(status?.type === "like");
      setIsDisliked(status?.type === "dislike");
    } catch {
      setLikesCount(comment.likes?.length || 0);
      setDislikesCount(comment.dislikes?.length || 0);
      setIsLiked(false);
      setIsDisliked(false);
    }
  };

  useEffect(() => {
    loadReactionMeta();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [_id, user?._id]);

  const handleEdit = async () => {
    if (!editContent.trim()) return toast.error("Comment cannot be empty");

    try {
      const updated = await updateComment(_id, editContent);
      setLocalText(updated.text);
      setIsEditing(false);
      onUpdated?.(updated);
      toast.success("Comment updated");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to update comment");
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this comment?")) return;

    try {
      setIsDeleting(true);
      await deleteComment(_id);
      onDeleted?.(_id);
      toast.success("Comment deleted");
    } catch {
      toast.error("Failed to delete comment");
    } finally {
      setIsDeleting(false);
    }
  };

  const handleReaction = async (type) => {
    if (!user) {
      toast.error(`Please login to ${type} comments`);
      return;
    }

    try {
      const result = await toggleLikeDislike({
        targetType: "Comment",
        targetId: _id,
        type,
      });

      setLikesCount(result?.likes ?? likesCount);
      setDislikesCount(result?.dislikes ?? dislikesCount);
      setIsLiked(result?.userAction === "like");
      setIsDisliked(result?.userAction === "dislike");
    } catch {
      toast.error(`Failed to ${type} comment`);
    }
  };

  return (
    <div className="yt-comment">
      <img
        src={commentAvatar}
        alt={commentAuthor}
        className="yt-comment-avatar"
        onError={(e) => (e.target.src = "https://via.placeholder.com/40")}
      />

      <div className="yt-comment-content">
        <div className="yt-comment-meta">
          <span className="yt-comment-author">{commentAuthor}</span>
          <span className="yt-comment-date">
            {commentDate} {isEdited && <span>(edited)</span>}
          </span>
        </div>

        {isEditing ? (
          <div className="yt-comment-edit">
            <textarea
              value={editContent}
              onChange={(e) => setEditContent(e.target.value)}
              rows={2}
              className="yt-comment-textarea"
            />
            <div className="yt-comment-edit-actions">
              <button
                onClick={handleEdit}
                className="yt-btn save"
                disabled={!editContent.trim()}
              >
                Save
              </button>
              <button
                onClick={() => {
                  setIsEditing(false);
                  setEditContent(localText);
                }}
                className="yt-btn cancel"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <p className="yt-comment-text">{localText}</p>
        )}

        <div className="yt-comment-buttons">
          <button
            onClick={() => handleReaction("like")}
            className={`yt-action-btn ${isLiked ? "active" : ""}`}
            title="Like"
          >
            <i className="bi bi-hand-thumbs-up"></i>
            <span>{likesCount}</span>
          </button>

          <button
            onClick={() => handleReaction("dislike")}
            className={`yt-action-btn ${isDisliked ? "active" : ""}`}
            title="Dislike"
          >
            <i className="bi bi-hand-thumbs-down"></i>
            <span>{dislikesCount}</span>
          </button>

          {isOwner && (
            <>
              <button
                className="yt-action-btn"
                onClick={() => {
                  setIsEditing(true);
                  setEditContent(localText);
                }}
                title="Edit"
              >
                <i className="bi bi-pencil"></i>
              </button>
              <button
                className="yt-action-btn"
                onClick={handleDelete}
                title="Delete"
                disabled={isDeleting}
              >
                {isDeleting ? (
                  <i className="bi bi-hourglass-split"></i>
                ) : (
                  <i className="bi bi-trash"></i>
                )}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Comment;
