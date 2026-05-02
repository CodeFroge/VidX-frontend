// src/pages/StoryWatch.jsx
import React, { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import Loader from "../components/common/Loader";
import CommentList from "../components/comment/CommentList";
import Modal from "../components/common/Modal";
import api from "../services/axios";
import {
  dislikeStory,
  fetchStoryById,
  likeStory,
} from "../services/storyService";
import "../styles/story/StoryWatch.css";
import {
  getLikesDislikesCount,
  getUserLikeStatus,
  toggleLikeDislike,
} from "../services/likeService";
import { useSelector } from "react-redux";

const StoryWatch = () => {
  const { storyId } = useParams();
  const [story, setStory] = useState(null);
  const [relatedStories, setRelatedStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [commentModalOpen, setCommentModalOpen] = useState(false);
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [moreModalOpen, setMoreModalOpen] = useState(false);
  const [liked, setLiked] = useState(false);
  const [disliked, setDisliked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [dislikeCount, setDislikeCount] = useState(0);
  const [showRelated, setShowRelated] = useState(true);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const { user } = useSelector((state) => state.auth);
  const storyContentRef = useRef(null);
  const speechRef = useRef(null);
  console.log("GETTING THE STORY ID", storyId);
  useEffect(() => {
    const fetchStory = async () => {
      try {
        setLoading(true);
        const fetchedStory = await fetchStoryById(storyId);
        setStory(fetchedStory);
        const countData = await getLikesDislikesCount("Story", storyId);
        setLikeCount(countData.likes);
        setDislikeCount(countData.dislikes);
        // ✅ Fetch user like status (JUST LIKE IN Watch.jsx)
        if (user && storyId) {
          const status = await getUserLikeStatus("Story", storyId);
          setLiked(status.type === "like");
          setDisliked(status.type === "dislike");
        }
        const relatedRes = await api.get(`/stories?exclude=${storyId}`);
        setRelatedStories(relatedRes.data);
      } catch (err) {
        console.error("Failed to fetch story:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchStory();
  }, [storyId]);

  const handleLike = async () => {
    try {
      await toggleLikeDislike({
        targetType: "Story",
        targetId: storyId,
        type: "like",
      });

      if (liked) {
        setLiked(false);
        setLikeCount((prev) => prev - 1);
      } else {
        setLiked(true);
        setDisliked(false);
        setLikeCount((prev) => (disliked ? prev + 2 : prev + 1));
        setDislikeCount((prev) => (disliked ? prev - 1 : prev));
      }
    } catch (err) {
      console.error("Like failed:", err);
    }
  };

  const handleDislike = async () => {
    try {
      await toggleLikeDislike({
        targetType: "Story",
        targetId: storyId,
        type: "dislike",
      });

      if (disliked) {
        setDisliked(false);
        setDislikeCount((prev) => prev - 1);
      } else {
        setDisliked(true);
        if (liked) setLikeCount((prev) => prev - 1);
        setLiked(false);
        setDislikeCount((prev) => prev + 1);
      }
    } catch (err) {
      console.error("Dislike failed:", err);
    }
  };

  const handleReadAloud = () => {
    if (!story?.content) return;

    if (isSpeaking) {
      speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(story.content);
    speechRef.current = utterance;
    utterance.onend = () => setIsSpeaking(false);
    speechSynthesis.speak(utterance);
    setIsSpeaking(true);
  };

  const handlePrint = () => {
    window.print();
  };

  if (loading || !story) return <Loader />;

  return (
    <div
      className={`story-watch-page ${showRelated ? "show-related" : "full-view"
        }`}
    >
      {commentModalOpen && (
        <Modal title="Comments" onClose={() => setCommentModalOpen(false)}>
          <CommentList targetId={storyId} targetType="Story" />
        </Modal>
      )}
      {shareModalOpen && (
        <Modal
          title="Share this Story"
          onClose={() => setShareModalOpen(false)}
        >
          <input
            type="text"
            value={window.location.href}
            readOnly
            className="share-link"
            onFocus={(e) => e.target.select()}
          />
          <div className="share-icons">
            <i className="bi bi-facebook"></i>
            <i className="bi bi-twitter"></i>
            <i className="bi bi-envelope"></i>
            <i className="bi bi-link-45deg"></i>
          </div>
        </Modal>
      )}
      {moreModalOpen && (
        <Modal title="More Actions" onClose={() => setMoreModalOpen(false)}>
          <button className="more-btn" onClick={handlePrint}>
            <i className="bi bi-printer"></i> Print
          </button>
          <button className="more-btn" onClick={handleReadAloud}>
            <i
              className={`bi ${isSpeaking ? "bi-stop-circle" : "bi-volume-up"}`}
            ></i>
            {isSpeaking ? "Stop Reading" : "Read Aloud"}
          </button>
        </Modal>
      )}

      <div className="story-watch-container">
        <div className="story-left">
          <img src={story.mediaUrl} alt={story.title} className="story-image" />
          <h2 className="story-title">{story.title}</h2>

          <div className="story-author">
            <img
              src={
                story.owner?.avatar
                  ? story.owner.avatar.startsWith("http")
                    ? story.owner.avatar
                    : `${import.meta.env.VITE_API_URL}${story.owner.avatar}`
                  : "/default-avatar.jpg"
              }
              alt="avatar"
              className="author-avatar"
            />
            <div className="author-info">
              <div className="author-name">{story.owner?.username}</div>
              <div className="author-meta">
                {story.views || 0} views •{" "}
                {new Date(story.createdAt).toLocaleDateString()}
              </div>
            </div>
            <button className="subscribe-btn">Subscribe</button>
          </div>

          <div className="story-actions">
            <button onClick={handleLike} className={liked ? "active" : ""}>
              <i
                className={`bi ${liked ? "bi-hand-thumbs-up-fill" : "bi-hand-thumbs-up"
                  }`}
              ></i>
              {likeCount}
            </button>
            <button
              onClick={handleDislike}
              className={disliked ? "active" : ""}
            >
              <i
                className={`bi ${disliked ? "bi-hand-thumbs-down-fill" : "bi-hand-thumbs-down"
                  }`}
              ></i>{" "}
              {dislikeCount}
            </button>
            <button onClick={() => setCommentModalOpen(true)}>
              <i className="bi bi-chat"></i>
            </button>
            <button onClick={() => setShareModalOpen(true)}>
              <i className="bi bi-share"></i>
            </button>
            <button onClick={() => setMoreModalOpen(true)}>
              <i className="bi bi-three-dots"></i>
            </button>
          </div>

          {story.content && (
            <div className="story-content" ref={storyContentRef}>
              <p>
                <span className="drop-cap">{story.content.charAt(0)}</span>
                {story.content.slice(1)}
              </p>
            </div>
          )}
        </div>

        {showRelated && (
          <div className="story-right">
            <h5 className="related-heading">
              Related Stories
              <i
                className="bi bi-x-lg close-related"
                onClick={() => setShowRelated(false)}
              ></i>
            </h5>
            <div className="related-list">
              {relatedStories.map((s, idx) => (
                <div
                  key={idx}
                  className="related-item"
                  onClick={() => (window.location.href = `/story/${s._id}`)}
                >
                  <img src={s.mediaUrl} alt={s.title} />
                  <div className="related-info">
                    <div className="related-title">{s.title}</div>
                    <div className="related-author">{s.owner?.username}</div>
                    <div className="related-date">
                      {new Date(s.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {!showRelated && (
          <div className="related-toggle">
            <button onClick={() => setShowRelated(true)}>
              <i className="bi bi-chevron-left"></i> Show Related
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default StoryWatch;
