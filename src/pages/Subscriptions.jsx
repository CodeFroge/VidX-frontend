// src/pages/Subscriptions.jsx
import React, { useEffect, useState } from "react";
import "../styles/pages/subscriptions.css";
import VideoCard from "../components/video/VideoCard";
import ChannelAvatar from "../components/Profile/ChannelAvatar";
import { getSubscriptionFeed } from "../services/uploadService";
import { getMySubscriptions } from "../services/subscriptionService";

const Subscriptions = () => {
  const [subscribedChannels, setSubscribedChannels] = useState([]);
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError("");

      // Fetch subscribed channels
      const channelsData = await getMySubscriptions();
      setSubscribedChannels(channelsData?.subscriptions || []);

      // Fetch videos from subscribed channels
      const videosData = await getSubscriptionFeed({ page, limit: 20 });
      setVideos(videosData?.videos || []);
    } catch (err) {
      setError(
        err?.response?.data?.message || "Failed to load subscriptions."
      );
      console.error("Error fetching subscriptions:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleVideoDeleted = (videoId) => {
    setVideos((prev) => prev.filter((v) => v._id !== videoId));
  };

  return (
    <div className="subscriptions-page">
      <h2 className="subscriptions-title">Subscriptions</h2>

      {error && <p className="error-message">{error}</p>}

      {loading ? (
        <p className="loading-message">Loading subscriptions...</p>
      ) : (
        <>
          {subscribedChannels.length > 0 && (
            <div className="subscribed-channels">
              <h3 className="channels-title">Your Subscribed Channels</h3>
              <div className="channels-grid">
                {subscribedChannels.map((channel) => (
                  <ChannelAvatar
                    key={channel._id}
                    channel={{
                      ...channel,
                      avatar: channel.profileImage,
                    }}
                  />
                ))}
              </div>
            </div>
          )}

          <div className="subscription-videos-section">
            <h3 className="videos-title">Latest from Your Subscriptions</h3>
            {videos.length === 0 ? (
              <p className="empty-message">
                {subscribedChannels.length === 0
                  ? "You haven't subscribed to any channels yet."
                  : "No videos from your subscriptions yet."}
              </p>
            ) : (
              <div className="subscription-videos-grid">
                {videos.map((video) => (
                  <VideoCard
                    key={video._id}
                    video={video}
                    onVideoDeleted={handleVideoDeleted}
                  />
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default Subscriptions;
