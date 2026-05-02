import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import Comment from "./Comment";
import { getComments, addComment } from "../../services/commentService";
import {
  fetchCommentsStart,
  fetchCommentsSuccess,
  fetchCommentsFailure,
  addComment as addCommentAction,
  removeComment as removeCommentAction,
  updateCommentInList,
} from "../../redux/slices/commentSlice";
import { toast } from "react-toastify";
import Loader from "../common/Loader";
import "../../styles/comment/CommentList.css";

const CommentList = ({ targetId, targetType = "Video" }) => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { comments, loading } = useSelector((state) => state.comments);
  const [newComment, setNewComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [inputFocused, setInputFocused] = useState(false);
  useEffect(() => {
    const fetchCommentsForTarget = async () => {
      if (!targetId) return;

      try {
        dispatch(fetchCommentsStart());
        const data = await getComments(targetType, targetId);
        dispatch(fetchCommentsSuccess(data));
      } catch (error) {
        console.error("Failed to fetch comments:", error);
        dispatch(fetchCommentsFailure(error.message));
        toast.error("Failed to load comments");
      }
    };

    fetchCommentsForTarget();
  }, [targetId, targetType, dispatch]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user) {
      toast.error("Please login to comment");
      return;
    }

    if (!newComment.trim()) {
      toast.error("Comment cannot be empty");
      return;
    }

    try {
      setSubmitting(true);
      const comment = await addComment(targetId, newComment);
      dispatch(addCommentAction(comment));
      setNewComment("");
      setInputFocused(false);
    } catch (error) {
      console.error("Failed to add comment:", error);
      toast.error(error.response?.data?.message || "Failed to add comment");
    } finally {
      setSubmitting(false);
    }
  };

  const handleCommentDeleted = (commentId) => {
    dispatch(removeCommentAction(commentId));
  };

  const handleCommentUpdated = (updatedComment) => {
    dispatch(updateCommentInList(updatedComment));
  };

  if (loading) return <Loader />;

  return (
    <div className="yt-comment-section p-2 mt-4">
      <div className="fw-bold mb-3">{comments?.length || 0} Comments</div>

      {user ? (
        <form
          onSubmit={handleSubmit}
          className="d-flex flex-column mb-4 position-relative"
        >
          <div className="d-flex gap-2">
            <img
              src={
                user.avatar
                  ? user.avatar.startsWith("http")
                    ? user.avatar
                    : `${import.meta.env.VITE_API_URL}${user.avatar}`
                  : "/default-avatar.jpg"
              }
              alt="avatar"
              className="rounded-circle"
              width="40"
              height="40"
              style={{ objectFit: "cover" }}
              onError={(e) => {
                e.target.src = "/default-avatar.jpg";
              }}
            />
            <div className="flex-grow-1">
              <input
                className="form-control border-0 border-bottom rounded-0 shadow-none"
                type="text"
                placeholder="Add a public comment..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                onFocus={() => setInputFocused(true)}
                disabled={submitting}
              />
              {inputFocused && (
                <div className="mt-2 d-flex justify-content-end gap-2">
                  <button
                    type="button"
                    className="btn btn-sm btn-light"
                    onClick={() => {
                      setNewComment("");
                      setInputFocused(false);
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn btn-sm btn-primary"
                    disabled={!newComment.trim() || submitting}
                  >
                    {submitting ? (
                      <i className="bi bi-hourglass-split"></i>
                    ) : (
                      "Comment"
                    )}
                  </button>
                </div>
              )}
            </div>
          </div>
        </form>
      ) : (
        <div className="text-muted mb-3">
          <p>
            Please <a href="/login">sign in</a> to comment.
          </p>
        </div>
      )}

      <div className="yt-comment-list">
        {comments?.length > 0 ? (
          comments.map((comment) => (
            <Comment
              key={comment._id}
              comment={comment}
              onDeleted={handleCommentDeleted}
              onUpdated={handleCommentUpdated}
            />
          ))
        ) : (
          <div className="text-secondary">No comments yet. Be the first!</div>
        )}
      </div>
    </div>
  );
};

export default CommentList;
