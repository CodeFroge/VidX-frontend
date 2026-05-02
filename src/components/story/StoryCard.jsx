import React from "react";
import { Link } from "react-router-dom";
import { formatDate } from "../../utils/formatDate";
import { formatViews } from "../../utils/videoUtils";
import "../../styles/video/VideoCard.css"; // Reuse same CSS for unified style

const BASE_URL = "http://localhost:7841";

const StoryCard = ({ story }) => {
  const {
    _id,
    title,
    mediaUrl,
    mediaType,
    views = 0,
    createdAt,
    owner,
    isPremium = false,
    price = 0,
    category = "Story"
  } = story;

  const channelName = owner?.username || "Unknown User";
  const channelAvatar = owner?.avatar
    ? owner.avatar.startsWith("http")
      ? owner.avatar
      : `${BASE_URL}/${owner.avatar.replace(/^\/?uploads/, "uploads")}`
    : "/default-avatar.jpg";

  const formattedViews = formatViews(views);
  const formattedDate = formatDate(createdAt) || "Unknown date";

  const validThumbnail = mediaUrl
    ? mediaUrl.startsWith("http")
      ? mediaUrl
      : `${BASE_URL}/${mediaUrl.replace(/^\/?uploads/, "uploads")}`
    : "/default-thumbnail.jpg";

  return (
    <Link to={`/storyWatch/${_id}`} className="video-card story-card enhanced-story-card">
      <div className="thumbnail-wrapper">
        {mediaType === "image" ? (
          <img
            src={validThumbnail}
            alt={title}
            className="thumbnail"
            onError={(e) => (e.target.src = "/default-thumbnail.jpg")}
          />
        ) : (
          <video
            src={validThumbnail}
            className="thumbnail"
            muted
            autoPlay
            loop
            playsInline
            preload="metadata"
          />
        )}
        <span className="badge">Story</span>
        {isPremium && (
          <span className="premium-story-badge">
            🔒 Premium
          </span>
        )}
        {isPremium && price > 0 && (
          <span className="price-badge">${price.toFixed(2)}</span>
        )}
      </div>

      <div className="video-card-info">
        <img
          src={channelAvatar}
          alt={channelName}
          className="channel-avatar"
          onError={(e) => (e.target.src = "/default-avatar.jpg")}
        />

        <div className="text-info">
          <h4 className="title" title={title}>
            {title.length > 40 ? title.slice(0, 40) + "..." : title}
          </h4>
          <p className="channel-name">@{channelName}</p>
          <p className="category-tag">{category}</p>
          <p className="meta">
            {formattedViews} views • {formattedDate}
          </p>
        </div>
      </div>
    </Link>
  );
};

export default StoryCard;
