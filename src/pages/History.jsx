// src/pages/History.jsx
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../styles/pages/History.css";
import { formatViews } from "../utils/videoUtils";
import {
  clearWatchHistory,
  getWatchHistory,
  removeFromWatchHistory,
} from "../services/userService";

const History = () => {
  const [historyItems, setHistoryItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState("");

  const loadHistory = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await getWatchHistory();
      // Filter out deleted videos
      const filteredHistory = (data?.history || []).filter(
        (entry) => entry?.video && !entry.video.isDeleted
      );
      setHistoryItems(filteredHistory);
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to load watch history.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHistory();
  }, []);

  const handleRemove = async (videoId) => {
    try {
      setActionLoading(true);
      await removeFromWatchHistory(videoId);
      setHistoryItems((prev) =>
        prev.filter((entry) => entry?.video?._id !== videoId)
      );
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to remove video.");
    } finally {
      setActionLoading(false);
    }
  };

  const handleClear = async () => {
    try {
      setActionLoading(true);
      await clearWatchHistory();
      setHistoryItems([]);
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to clear history.");
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="history-page">
      <div className="history-title-row">
        <h2 className="history-title">Watch History</h2>
        {historyItems.length > 0 && (
          <button
            className="history-action-btn"
            onClick={handleClear}
            disabled={actionLoading}
          >
            Clear all
          </button>
        )}
      </div>

      {loading && <p>Loading watch history...</p>}
      {error && <p className="history-error">{error}</p>}
      {!loading && !error && historyItems.length === 0 && (
        <p>You haven&apos;t watched any videos yet.</p>
      )}

      <div className="history-list">
        {historyItems.map((entry) => {
          const video = entry.video;
          if (!video?._id) return null;

          return (
            <div key={video._id} className="history-item">
              <Link to={`/watch/${video._id}`} className="history-thumbnail">
                <img
                  src={video.thumbnailUrl || "/default-thumbnail.jpg"}
                  alt={video.title}
                />
                <span className="duration">{video.duration || "0:00"}</span>
              </Link>

              <div className="history-info">
                <Link to={`/watch/${video._id}`} className="video-title">
                  {video.title}
                </Link>
                <div className="channel-section">
                  <img
                    src={video.uploader?.avatar || "/default-avatar.jpg"}
                    alt={video.uploader?.username || "Channel"}
                    className="channel-avatar"
                  />
                  <div className="channel-meta">
                    <p className="channel-name">
                      {video.uploader?.username || "Unknown Channel"}
                    </p>
                    <p className="video-views">{formatViews(video.views || 0)}</p>
                  </div>
                </div>

                <div className="history-item-footer">
                  <p className="watched-at">
                    Watched {new Date(entry.watchedAt).toLocaleString()}
                  </p>
                  <button
                    className="history-action-btn small"
                    onClick={() => handleRemove(video._id)}
                    disabled={actionLoading}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default History;
