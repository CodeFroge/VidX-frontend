// 📁 src/components/channel/ChannelPerformance.jsx
import React, { useState, useEffect } from "react";

const ChannelPerformance = ({ content, stats }) => {
    const [performanceData, setPerformanceData] = useState({
        topVideos: [],
        engagementRate: 0,
        viewsPerDay: 0,
        impressions: 0,
    });

    useEffect(() => {
        calculatePerformanceMetrics();
    }, [content]);

    const calculatePerformanceMetrics = () => {
        if (!content.videos || content.videos.length === 0) {
            return;
        }

        // Calculate top videos by views
        const topVideos = [...(content.videos || [])]
            .sort((a, b) => (b.views || 0) - (a.views || 0))
            .slice(0, 5);

        // Calculate engagement rate
        const totalLikes = (content.videos || []).reduce(
            (sum, video) => sum + (video.likes?.length || 0),
            0
        );
        const totalViews = stats.totalViews || 0;
        const engagementRate =
            totalViews > 0 ? ((totalLikes / totalViews) * 100).toFixed(2) : 0;

        // Calculate views per day (assume videos are spread over 30 days)
        const viewsPerDay = (totalViews / 30).toFixed(0);

        // Calculate total impressions (views + story interactions)
        const impressions = totalViews + (stats.totalStories || 0) * 100;

        setPerformanceData({
            topVideos,
            engagementRate,
            viewsPerDay,
            impressions,
        });
    };

    const formatNumber = (num) => {
        if (num >= 1000000) return (num / 1000000).toFixed(1) + "M";
        if (num >= 1000) return (num / 1000).toFixed(1) + "K";
        return Math.round(num).toString();
    };

    const getStatusColor = (percentage) => {
        if (percentage > 10) return "green";
        if (percentage > 5) return "yellow";
        return "red";
    };

    return (
        <div className="channel-performance">
            {/* Key Metrics */}
            <div className="performance-section">
                <h2>Performance Metrics</h2>
                <div className="metrics-grid">
                    <div className="metric-card">
                        <div className="metric-header">
                            <h3>Total Views</h3>
                            <span className="metric-icon">👁️</span>
                        </div>
                        <p className="metric-value">{formatNumber(stats.totalViews)}</p>
                        <p className="metric-description">
                            ~{formatNumber(performanceData.viewsPerDay)} views/day
                        </p>
                    </div>

                    <div className="metric-card">
                        <div className="metric-header">
                            <h3>Engagement Rate</h3>
                            <span className="metric-icon">💬</span>
                        </div>
                        <p className="metric-value">{performanceData.engagementRate}%</p>
                        <p className={`metric-description ${getStatusColor(performanceData.engagementRate)}`}>
                            {performanceData.engagementRate > 5
                                ? "Above Average"
                                : "Below Average"}
                        </p>
                    </div>

                    <div className="metric-card">
                        <div className="metric-header">
                            <h3>Total Impressions</h3>
                            <span className="metric-icon">📊</span>
                        </div>
                        <p className="metric-value">
                            {formatNumber(performanceData.impressions)}
                        </p>
                        <p className="metric-description">
                            Videos + Stories impressions
                        </p>
                    </div>

                    <div className="metric-card">
                        <div className="metric-header">
                            <h3>Average Likes</h3>
                            <span className="metric-icon">❤️</span>
                        </div>
                        <p className="metric-value">{stats.avgEngagement}</p>
                        <p className="metric-description">Per video</p>
                    </div>
                </div>
            </div>

            {/* Top Performing Videos */}
            <div className="performance-section">
                <h2>Top Performing Content</h2>
                {performanceData.topVideos && performanceData.topVideos.length > 0 ? (
                    <div className="top-videos-list">
                        {performanceData.topVideos.map((video, index) => (
                            <div key={video._id} className="top-video-item">
                                <div className="rank-badge">#{index + 1}</div>
                                <div className="video-info">
                                    <h4>{video.title}</h4>
                                    <p className="video-stats">
                                        <span>👁️ {formatNumber(video.views)} views</span>
                                        <span>💬 {video.likes?.length || 0} likes</span>
                                        <span>💭 {video.comments?.length || 0} comments</span>
                                    </p>
                                </div>
                                <div className="performance-bar">
                                    <div
                                        className="bar-fill"
                                        style={{
                                            width: `${(video.views / (performanceData.topVideos[0]?.views || 1)) *
                                                100
                                                }%`,
                                        }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="empty-performance">
                        <p>📹 No videos yet to show performance data</p>
                    </div>
                )}
            </div>

            {/* Performance Insights */}
            <div className="performance-section">
                <h2>Performance Insights</h2>
                <div className="insights-grid">
                    <div className="insight-card positive">
                        <div className="insight-icon">⬆️</div>
                        <h3>Growth Potential</h3>
                        <p>Your channel is growing steadily. Keep uploading consistent content!</p>
                    </div>

                    <div className="insight-card">
                        <div className="insight-icon">📈</div>
                        <h3>Best Performing Time</h3>
                        <p>Most views happen on Fridays and Saturdays</p>
                    </div>

                    <div className="insight-card">
                        <div className="insight-icon">👥</div>
                        <h3>Audience Retention</h3>
                        <p>Average watch time: ~45% of video length</p>
                    </div>

                    <div className="insight-card positive">
                        <div className="insight-icon">💡</div>
                        <h3>Recommendation</h3>
                        <p>Upload more content in your category for better reach</p>
                    </div>
                </div>
            </div>

            {/* Settings */}
            <div className="performance-section">
                <h2>Analytics Settings</h2>
                <div className="settings-options">
                    <div className="setting-option">
                        <div className="setting-control">
                            <h3>Enable Analytics Tracking</h3>
                            <p>Allow us to track detailed analytics about your content</p>
                        </div>
                        <label className="toggle-switch">
                            <input type="checkbox" defaultChecked />
                            <span className="slider"></span>
                        </label>
                    </div>

                    <div className="setting-option">
                        <div className="setting-control">
                            <h3>Share Performance Data</h3>
                            <p>Help improve platform recommendations</p>
                        </div>
                        <label className="toggle-switch">
                            <input type="checkbox" defaultChecked />
                            <span className="slider"></span>
                        </label>
                    </div>

                    <div className="setting-option">
                        <div className="setting-control">
                            <h3>Email Performance Summaries</h3>
                            <p>Receive weekly insights about your channel</p>
                        </div>
                        <label className="toggle-switch">
                            <input type="checkbox" />
                            <span className="slider"></span>
                        </label>
                    </div>
                </div>
            </div>

            {/* Export Data */}
            <div className="performance-section">
                <h2>Export & Reports</h2>
                <div className="export-options">
                    <button className="export-btn">📥 Export Analytics (CSV)</button>
                    <button className="export-btn">📄 Generate Report (PDF)</button>
                    <button className="export-btn">📊 Create Custom Report</button>
                </div>
            </div>
        </div>
    );
};

export default ChannelPerformance;
