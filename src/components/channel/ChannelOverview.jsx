// 📁 src/components/channel/ChannelOverview.jsx
import React from "react";

const ChannelOverview = ({ channel, stats }) => {
    const formatNumber = (num) => {
        if (num >= 1000000) return (num / 1000000).toFixed(1) + "M";
        if (num >= 1000) return (num / 1000).toFixed(1) + "K";
        return num.toString();
    };

    return (
        <div className="channel-overview">
            <div className="overview-section">
                <h2>Channel Summary</h2>
                <div className="overview-grid">
                    <div className="overview-card">
                        <div className="card-icon subscribers">👥</div>
                        <div className="card-content">
                            <h3>Subscribers</h3>
                            <p className="card-value">{formatNumber(stats.totalSubscribers)}</p>
                            <span className="card-change">Total subscribers</span>
                        </div>
                    </div>

                    <div className="overview-card">
                        <div className="card-icon views">👁️</div>
                        <div className="card-content">
                            <h3>Total Views</h3>
                            <p className="card-value">{formatNumber(stats.totalViews)}</p>
                            <span className="card-change">Across all content</span>
                        </div>
                    </div>

                    <div className="overview-card">
                        <div className="card-icon engagement">💬</div>
                        <div className="card-content">
                            <h3>Avg. Engagement</h3>
                            <p className="card-value">{stats.avgEngagement}</p>
                            <span className="card-change">Likes per video</span>
                        </div>
                    </div>

                    <div className="overview-card">
                        <div className="card-icon content">📹</div>
                        <div className="card-content">
                            <h3>Total Content</h3>
                            <p className="card-value">
                                {stats.totalVideos + stats.totalStories}
                            </p>
                            <span className="card-change">
                                {stats.totalVideos} videos, {stats.totalStories} stories
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="overview-section">
                <h2>Channel Information</h2>
                <div className="channel-description-box">
                    <p className="label">Description</p>
                    <p className="description">
                        {channel.description || "No description added yet"}
                    </p>
                </div>
            </div>

            <div className="overview-section">
                <h2>Quick Actions</h2>
                <div className="quick-actions">
                    <a href="/upload" className="action-button upload">
                        📤 Upload Content
                    </a>
                    <a href="#customize" className="action-button customize">
                        ✏️ Edit Channel
                    </a>
                    <a href="/history" className="action-button history">
                        📊 View Analytics
                    </a>
                </div>
            </div>
        </div>
    );
};

export default ChannelOverview;
