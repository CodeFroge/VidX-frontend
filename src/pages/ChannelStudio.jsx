// 📁 src/pages/ChannelStudio.jsx
import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { getChannelById } from "../services/channelService";
import { getUserContent } from "../services/userService";
import { loginSuccess } from "../redux/slices/authSlice";
import ChannelOverview from "../components/channel/ChannelOverview";
import ChannelContent from "../components/channel/ChannelContent";
import ChannelCustomize from "../components/channel/ChannelCustomize";
import ChannelPerformance from "../components/channel/ChannelPerformance";
import "../styles/pages/channel-studio.css";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:7841";

// Helper function to normalize image URLs
const normalizeImageUrl = (imageUrl) => {
    if (!imageUrl) return "/default-thumbnail.jpg";
    if (imageUrl.startsWith("http")) return imageUrl;
    return `${BASE_URL}/${imageUrl.replace(/^\/?uploads/, "uploads")}`;
};

const ChannelStudio = () => {
    const { user } = useSelector((state) => state.auth);
    const [activeTab, setActiveTab] = useState("overview");
    const [channel, setChannel] = useState(null);
    const [userContent, setUserContent] = useState({ videos: [], stories: [] });
    const [loading, setLoading] = useState(true);
    const [channelStats, setChannelStats] = useState({
        totalViews: 0,
        totalSubscribers: 0,
        totalVideos: 0,
        totalStories: 0,
        avgEngagement: 0,
    });

    // Fetch channel and content
    useEffect(() => {
        const fetchChannelData = async () => {
            try {
                if (!user || !user.channel) {
                    toast.error("You need to have a channel to access this page");
                    return;
                }

                setLoading(true);

                // Fetch channel details
                const channelData = await getChannelById(user.channel);
                setChannel(channelData);

                // Fetch user's content
                const content = await getUserContent(user._id);
                setUserContent(content);

                // Calculate stats
                const totalViews = (content.videos || []).reduce(
                    (sum, video) => sum + (video.views || 0),
                    0
                );
                const totalVideos = (content.videos || []).length;
                const totalStories = (content.stories || []).length;
                const totalSubscribers = channelData.subscribers?.length || 0;

                // Calculate average engagement (likes per video)
                const totalLikes = (content.videos || []).reduce(
                    (sum, video) => sum + (video.likes?.length || 0),
                    0
                );
                const avgEngagement =
                    totalVideos > 0 ? Math.round(totalLikes / totalVideos) : 0;

                setChannelStats({
                    totalViews,
                    totalSubscribers,
                    totalVideos,
                    totalStories,
                    avgEngagement,
                });
            } catch (error) {
                console.error("Failed to fetch channel data:", error);
                toast.error("Failed to load channel data");
            } finally {
                setLoading(false);
            }
        };

        fetchChannelData();
    }, [user]);

    const handleChannelUpdate = (updatedChannel) => {
        setChannel(updatedChannel);
        toast.success("Channel updated successfully!");
    };

    if (loading) {
        return (
            <div className="channel-studio-loading">
                <div className="spinner"></div>
                <p>Loading your channel...</p>
            </div>
        );
    }

    if (!channel) {
        return (
            <div className="channel-studio-error">
                <h2>Channel Not Found</h2>
                <p>You don't have a channel yet. Create one to get started!</p>
            </div>
        );
    }

    return (
        <div className="channel-studio-container">
            {/* Header */}
            <div className="channel-studio-header">
                <div className="studio-banner">
                    <img
                        src={normalizeImageUrl(channel.banner)}
                        alt="Channel Banner"
                        onError={(e) => {
                            e.target.style.display = "none";
                            e.target.parentElement.style.background =
                                "linear-gradient(135deg, #2f6298 0%, #1a3a52 100%)";
                        }}
                    />
                </div>
                <div className="studio-profile">
                    <img
                        src={normalizeImageUrl(channel.profileImage)}
                        alt={channel.name}
                        className="studio-avatar"
                        onError={(e) => (e.target.src = "/default-avatar.jpg")}
                    />
                    <div className="studio-info">
                        <h1>{channel.name}</h1>
                        <p>@{channel.name.replace(/\s+/g, "").toLowerCase()}</p>
                        <div className="studio-stats">
                            <div className="stat-item">
                                <span className="stat-value">{channelStats.totalSubscribers}</span>
                                <span className="stat-label">Subscribers</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-value">
                                    {(channelStats.totalViews / 1000).toFixed(1)}K
                                </span>
                                <span className="stat-label">Total Views</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-value">{channelStats.totalVideos}</span>
                                <span className="stat-label">Videos</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-value">{channelStats.totalStories}</span>
                                <span className="stat-label">Stories</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Navigation Tabs */}
            <div className="channel-studio-tabs">
                <button
                    className={`tab-button ${activeTab === "overview" ? "active" : ""}`}
                    onClick={() => setActiveTab("overview")}
                >
                    Overview
                </button>
                <button
                    className={`tab-button ${activeTab === "content" ? "active" : ""}`}
                    onClick={() => setActiveTab("content")}
                >
                    Content ({channelStats.totalVideos + channelStats.totalStories})
                </button>
                <button
                    className={`tab-button ${activeTab === "customize" ? "active" : ""}`}
                    onClick={() => setActiveTab("customize")}
                >
                    Customize
                </button>
                <button
                    className={`tab-button ${activeTab === "performance" ? "active" : ""}`}
                    onClick={() => setActiveTab("performance")}
                >
                    Performance
                </button>
            </div>

            {/* Tab Content */}
            <div className="channel-studio-content">
                {activeTab === "overview" && (
                    <ChannelOverview channel={channel} stats={channelStats} />
                )}
                {activeTab === "content" && (
                    <ChannelContent content={userContent} />
                )}
                {activeTab === "customize" && (
                    <ChannelCustomize
                        channel={channel}
                        onUpdate={handleChannelUpdate}
                    />
                )}
                {activeTab === "performance" && (
                    <ChannelPerformance content={userContent} stats={channelStats} />
                )}
            </div>
        </div>
    );
};

export default ChannelStudio;
