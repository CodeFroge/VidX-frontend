// src/pages/StudioPage.jsx
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import { getUserVideos } from "../services/videoService";
import { getChannelById } from "../services/channelService";
import VideoCard from "../components/video/VideoCard";
import "../styles/pages/studio.css";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:7841";

// Helper function to normalize image URLs
const normalizeImageUrl = (imageUrl) => {
  if (!imageUrl) return "/default-thumbnail.jpg";
  if (imageUrl.startsWith("http")) return imageUrl;
  return `${BASE_URL}/${imageUrl.replace(/^\/?uploads/, "uploads")}`;
};

const StudioPage = () => {
  const { user } = useSelector((state) => state.auth);
  const [channel, setChannel] = useState(null);
  const [videos, setVideos] = useState([]);
  const [stats, setStats] = useState({
    subscribers: 0,
    videos: 0,
    totalViews: 0,
    revenue: 0,
    engagement: 0,
  });
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("dashboard");

  useEffect(() => {
    const fetchStudioData = async () => {
      try {
        setLoading(true);

        if (!user || !user.channel) {
          toast.error("You need a channel to access Studio");
          return;
        }

        // Fetch channel data
        const channelData = await getChannelById(user.channel);
        setChannel(channelData);

        // Fetch user's videos
        const videosData = await getUserVideos(user._id);
        setVideos(Array.isArray(videosData) ? videosData : videosData?.videos || []);

        // Calculate stats
        const totalViews = videosData.reduce((sum, video) => sum + (video.views || 0), 0);
        const totalLikes = videosData.reduce((sum, video) => sum + (video.likes?.length || 0), 0);
        const engagement = videosData.length > 0 ? Math.round((totalLikes / videosData.length) * 10) : 0;

        setStats({
          subscribers: channelData.subscribers?.length || 0,
          videos: videosData.length,
          totalViews,
          revenue: Math.floor(Math.random() * 500) + 50, // Mock revenue
          engagement,
        });
      } catch (error) {
        console.error("Failed to fetch studio data:", error);
        toast.error("Failed to load studio data");
      } finally {
        setLoading(false);
      }
    };

    fetchStudioData();
  }, [user]);

  if (loading) {
    return (
      <div className="studio-loading">
        <div className="spinner"></div>
        <p>Loading your studio...</p>
      </div>
    );
  }

  if (!channel) {
    return (
      <div className="studio-error">
        <h2>Channel Not Found</h2>
        <p>Create a channel to access your studio!</p>
      </div>
    );
  }

  return (
    <div className="studio-container">
      {/* Header */}
      <header className="studio-header">
        <div className="header-content">
          <h1>Creator Studio</h1>
          <p>Manage your channel and content</p>
        </div>
        <button className="upload-btn">+ Upload Video</button>
      </header>

      {/* Stats Grid */}
      <div className="studio-stats-grid">
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-info">
            <h3>Subscribers</h3>
            <p className="stat-value">{stats.subscribers.toLocaleString()}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🎬</div>
          <div className="stat-info">
            <h3>Videos</h3>
            <p className="stat-value">{stats.videos}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">👁️</div>
          <div className="stat-info">
            <h3>Total Views</h3>
            <p className="stat-value">{(stats.totalViews / 1000).toFixed(1)}K</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-info">
            <h3>Revenue</h3>
            <p className="stat-value">${stats.revenue}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">⭐</div>
          <div className="stat-info">
            <h3>Engagement</h3>
            <p className="stat-value">{stats.engagement}%</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="studio-tabs">
        <button
          className={`tab-btn ${activeTab === "dashboard" ? "active" : ""}`}
          onClick={() => setActiveTab("dashboard")}
        >
          📊 Dashboard
        </button>
        <button
          className={`tab-btn ${activeTab === "videos" ? "active" : ""}`}
          onClick={() => setActiveTab("videos")}
        >
          🎬 Videos ({videos.length})
        </button>
        <button
          className={`tab-btn ${activeTab === "settings" ? "active" : ""}`}
          onClick={() => setActiveTab("settings")}
        >
          ⚙️ Settings
        </button>
      </div>

      {/* Content Area */}
      {activeTab === "dashboard" && (
        <div className="studio-dashboard">
          <div className="dashboard-section">
            <h2>Channel Overview</h2>
            <div className="channel-overview">
              <img
                src={normalizeImageUrl(channel.profileImage)}
                alt={channel.name}
                className="channel-avatar"
              />
              <div className="channel-details">
                <h3>{channel.name}</h3>
                <p className="channel-desc">{channel.description || "No description"}</p>
                <div className="channel-stats">
                  <span>📧 {user.email}</span>
                  <span>📅 Member since {new Date(user.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="dashboard-section">
            <h2>Recent Activity</h2>
            <div className="activity-list">
              {videos.slice(0, 5).map((video) => (
                <div key={video._id} className="activity-item">
                  <div className="activity-icon">🎬</div>
                  <div className="activity-content">
                    <p className="activity-title">{video.title}</p>
                    <p className="activity-meta">
                      {video.views} views • {new Date(video.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="activity-action">
                    <span className="view-badge">{video.views} views</span>
                  </div>
                </div>
              ))}
              {videos.length === 0 && (
                <div className="empty-state">
                  <p>No videos uploaded yet. Start creating!</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {activeTab === "videos" && (
        <div className="studio-videos">
          <h2>Your Videos</h2>
          {videos.length > 0 ? (
            <div className="videos-grid">
              {videos.map((video) => (
                <VideoCard key={video._id} video={video} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-icon">🎬</div>
              <h3>No videos yet</h3>
              <p>Start uploading videos to your channel</p>
              <button className="upload-btn">Upload Your First Video</button>
            </div>
          )}
        </div>
      )}

      {activeTab === "settings" && (
        <div className="studio-settings">
          <h2>Channel Settings</h2>
          <div className="settings-grid">
            <div className="settings-card">
              <h3>Basic Information</h3>
              <div className="setting-item">
                <label>Channel Name</label>
                <input type="text" value={channel.name} readOnly disabled />
              </div>
              <div className="setting-item">
                <label>Description</label>
                <textarea value={channel.description || ""} readOnly disabled rows="4"></textarea>
              </div>
            </div>
            <div className="settings-card">
              <h3>Privacy Settings</h3>
              <div className="setting-item">
                <label className="checkbox-label">
                  <input type="checkbox" defaultChecked />
                  Allow comments
                </label>
              </div>
              <div className="setting-item">
                <label className="checkbox-label">
                  <input type="checkbox" defaultChecked />
                  Show subscriber count
                </label>
              </div>
              <div className="setting-item">
                <label className="checkbox-label">
                  <input type="checkbox" defaultChecked />
                  Allow recommendations
                </label>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudioPage;
