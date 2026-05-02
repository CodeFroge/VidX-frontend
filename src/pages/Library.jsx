import React, { useEffect, useMemo, useState } from "react";
import "../styles/pages/Library.css";
import { Link } from "react-router-dom";
import { getMyPlaylists } from "../services/playlistService";
import { getMyVideos } from "../services/videoService";
import { getLikedVideos, getWatchHistory } from "../services/userService";

const Library = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [history, setHistory] = useState([]);
  const [likedCount, setLikedCount] = useState(0);
  const [playlistCount, setPlaylistCount] = useState(0);
  const [uploadedCount, setUploadedCount] = useState(0);

  useEffect(() => {
    const loadLibraryData = async () => {
      try {
        setLoading(true);
        setError("");

        const [historyRes, likedRes, playlistsRes, uploadedRes] =
          await Promise.all([
            getWatchHistory(),
            getLikedVideos(),
            getMyPlaylists(),
            getMyVideos(),
          ]);

        setHistory(historyRes?.history || []);
        setLikedCount(likedRes?.pagination?.totalVideos ?? likedRes?.videos?.length ?? 0);
        setPlaylistCount(
          playlistsRes?.pagination?.totalPlaylists ??
            playlistsRes?.playlists?.length ??
            0
        );
        setUploadedCount(
          uploadedRes?.pagination?.totalVideos ?? uploadedRes?.videos?.length ?? 0
        );
      } catch (err) {
        setError(err?.response?.data?.message || "Failed to load library data.");
      } finally {
        setLoading(false);
      }
    };

    loadLibraryData();
  }, []);

  const recentHistoryVideos = useMemo(
    () => history.map((entry) => entry.video).filter(Boolean).slice(0, 8),
    [history]
  );

  return (
    <div className="library-container">
      <h4 className="section-title">Library</h4>

      {loading && <p>Loading your library...</p>}
      {error && <p className="library-error">{error}</p>}

      <div className="library-stats-grid">
        <Link className="library-stat-card" to="/history">
          <p className="library-stat-label">History</p>
          <p className="library-stat-value">{history.length}</p>
        </Link>
        <Link className="library-stat-card" to="/liked">
          <p className="library-stat-label">Liked Videos</p>
          <p className="library-stat-value">{likedCount}</p>
        </Link>
        <Link className="library-stat-card" to="/watch-later">
          <p className="library-stat-label">Playlists</p>
          <p className="library-stat-value">{playlistCount}</p>
        </Link>
        <Link className="library-stat-card" to="/studio">
          <p className="library-stat-label">Your Videos</p>
          <p className="library-stat-value">{uploadedCount}</p>
        </Link>
      </div>

      <div className="library-section">
        <div className="library-section-head">
          <h5>History</h5>
          <Link to="/history" className="library-view-all">
            View all
          </Link>
        </div>

        {!loading && recentHistoryVideos.length === 0 && (
          <p className="empty-state">No watch history yet.</p>
        )}

        <div className="video-grid">
          {recentHistoryVideos.map((video) => (
            <div key={video._id} className="video-card">
              <div className="thumbnail-container">
                <img
                  src={video.thumbnailUrl || "/default-thumbnail.jpg"}
                  alt={video.title}
                  className="thumbnail"
                />
                <span className="time-badge">{video.duration || "0:00"}</span>
              </div>
              <div className="video-details">
                <Link to={`/watch/${video._id}`} className="video-title">
                  {video.title}
                </Link>
                <p className="video-channel">
                  {video.uploader?.username || "Unknown Channel"}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="library-section">
        <h5>Quick Access</h5>
        <div className="library-links">
          <Link to="/liked" className="library-link-pill">
            Open Liked Videos
          </Link>
          <Link to="/history" className="library-link-pill">
            Open History
          </Link>
          <Link to="/watch-later" className="library-link-pill">
            Open Watch Later
          </Link>
          <Link to="/studio" className="library-link-pill">
            Open Studio
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Library;
