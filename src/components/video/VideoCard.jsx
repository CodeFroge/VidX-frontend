import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { formatDate } from "../../utils/formatDate";
import { formatViews } from "../../utils/videoUtils";
import { deleteVideo } from "../../services/uploadService";
import "../../styles/video/VideoCard.css";

const BASE_URL = "http://localhost:7841";

const VideoCard = ({ video = {}, compact = false, onVideoDeleted }) => {
  const [showMenu, setShowMenu] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const menuRef = useRef(null);
  const navigate = useNavigate();
  const {
    _id,
    title,
    thumbnailUrl,
    views = 0,
    createdAt,
    uploader,
    duration = "0:00",
  } = video;

  const channelName = uploader?.username || "Unknown Channel";
  const channelAvatar = uploader?.avatar
    ? uploader.avatar.startsWith("http")
      ? uploader.avatar
      : `${BASE_URL}/${uploader.avatar.replace(/^\/?uploads/, "uploads")}`
    : "/default-avatar.jpg";

  const formattedViews = formatViews(views);
  const formattedDate = formatDate(createdAt) || "Unknown date";

  const validThumbnail = thumbnailUrl
    ? thumbnailUrl.startsWith("http")
      ? thumbnailUrl
      : `${BASE_URL}/${thumbnailUrl.replace(/^\/?uploads/, "uploads")}`
    : "/default-thumbnail.jpg";

  const cardHref = _id ? `/watch/${_id}` : "#";

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowMenu(false);
      }
    };

    if (showMenu) {
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [showMenu]);

  const handleMenuClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setShowMenu(!showMenu);
  };

  const handleDeleteVideo = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (window.confirm("Are you sure you want to delete this video?")) {
      setIsDeleting(true);
      try {
        await deleteVideo(_id);
        setShowMenu(false);
        if (onVideoDeleted) {
          onVideoDeleted(_id);
        }
      } catch (error) {
        console.error("Error deleting video:", error);
        alert("Failed to delete video");
      } finally {
        setIsDeleting(false);
      }
    }
  };

  const handleAddToPlaylist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    // TODO: Implement add to playlist functionality
    console.log("Add to playlist:", _id);
    setShowMenu(false);
  };

  const handleShareVideo = (e) => {
    e.preventDefault();
    e.stopPropagation();
    // TODO: Implement share functionality
    console.log("Share video:", _id);
    setShowMenu(false);
  };

  return (
    <Link to={cardHref} className={`video-card ${compact ? "compact" : ""}`}>
      <div className="thumbnail-wrapper">
        <img
          src={validThumbnail}
          alt={title}
          className="thumbnail"
          onError={(e) => (e.target.src = "/default-thumbnail.jpg")}
        />
        <span className="duration">{duration}</span>

        {/* Three Dots Menu Button */}
        <div className="video-menu-container" ref={menuRef}>
          <button
            className="video-menu-btn"
            onClick={handleMenuClick}
            title="More options"
            disabled={isDeleting}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="12" cy="5" r="1" />
              <circle cx="12" cy="12" r="1" />
              <circle cx="12" cy="19" r="1" />
            </svg>
          </button>

          {/* Dropdown Menu */}
          {showMenu && (
            <div className="video-menu-dropdown">
              <button className="menu-item" onClick={handleAddToPlaylist}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 5v14M5 12h14" />
                </svg>
                Add to Playlist
              </button>
              <button className="menu-item" onClick={handleShareVideo}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="18" cy="5" r="3" />
                  <circle cx="6" cy="12" r="3" />
                  <circle cx="18" cy="19" r="3" />
                  <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                  <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
                </svg>
                Share
              </button>
              <hr className="menu-divider" />
              <button
                className="menu-item delete-item"
                onClick={handleDeleteVideo}
                disabled={isDeleting}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                  <line x1="10" y1="11" x2="10" y2="17" />
                  <line x1="14" y1="11" x2="14" y2="17" />
                </svg>
                {isDeleting ? "Deleting..." : "Delete"}
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="video-card-info">
        {!compact && (
          <img
            src={channelAvatar}
            alt={channelName}
            className="channel-avatar"
            onError={(e) => (e.target.src = "/default-avatar.jpg")}
          />
        )}

        <div className="text-info">
          <h4 className="title" title={title}>
            {title?.length > 40 ? title.slice(0, 40) + "..." : title || "Untitled"}
          </h4>
          <p className="channel-name">{channelName}</p>
          <p className="meta">
            {formattedViews} views • {formattedDate}
          </p>
        </div>
      </div>
    </Link>
  );
};

export default VideoCard;
