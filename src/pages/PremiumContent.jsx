import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import VideoCard from "../components/video/VideoCard";
import StoryCard from "../components/story/StoryCard";
import "../styles/pages/premium-content.css";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:7841";

const PremiumContent = () => {
    const { user } = useSelector((state) => state.auth);
    const [activeTab, setActiveTab] = useState("videos");
    const [premiumContent, setPremiumContent] = useState({
        videos: [],
        stories: [],
    });
    const [loading, setLoading] = useState(true);
    const [filterSort, setFilterSort] = useState("newest");
    const [stats, setStats] = useState({ totalSpent: 0, itemsOwned: 0 });

    // Fetch premium/purchased content
    useEffect(() => {
        const fetchPremiumContent = async () => {
            try {
                setLoading(true);

                if (!user) {
                    toast.error("Please login to view premium content");
                    return;
                }

                // Simulated fetch - replace with actual API call
                // const response = await getPremiumContent(user._id);
                // setPremiumContent(response);

                // Mock data for demonstration
                setPremiumContent({
                    videos: [
                        {
                            _id: "pv1",
                            title: "Advanced React Patterns - Premium Edition",
                            thumbnail:
                                "https://images.unsplash.com/photo-1633356122544-f134324ef6db?w=400&h=300&fit=crop",
                            views: 45000,
                            duration: "2:15:30",
                            premium: true,
                            price: 9.99,
                            channel: {
                                name: "Tech Academy",
                                avatar:
                                    "https://i.pravatar.cc/150?img=12",
                            },
                            createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
                            category: "Web Development"
                        },
                        {
                            _id: "pv2",
                            title: "Full-Stack MERN Development Masterclass",
                            thumbnail:
                                "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=300&fit=crop",
                            views: 32000,
                            duration: "4:30:00",
                            premium: true,
                            price: 14.99,
                            channel: {
                                name: "Code Masters",
                                avatar:
                                    "https://i.pravatar.cc/150?img=8",
                            },
                            createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
                            category: "Full Stack"
                        },
                        {
                            _id: "pv3",
                            title: "Web Performance Optimization Secrets",
                            thumbnail:
                                "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&h=300&fit=crop",
                            views: 28500,
                            duration: "1:45:15",
                            premium: true,
                            price: 7.99,
                            channel: {
                                name: "Dev Insights",
                                avatar:
                                    "https://i.pravatar.cc/150?img=20",
                            },
                            createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
                            category: "Performance"
                        },
                    ],
                    stories: [
                        {
                            _id: "ps1",
                            title: "JavaScript Tips & Tricks Collection",
                            mediaUrl: "https://images.unsplash.com/photo-1633356122544-f134324ef6db?w=300&h=400&fit=crop",
                            mediaType: "image",
                            views: 12500,
                            premium: true,
                            price: 2.99,
                            owner: {
                                username: "JSMaster",
                                avatar: "https://i.pravatar.cc/150?img=5",
                            },
                            createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
                            category: "JavaScript"
                        },
                        {
                            _id: "ps2",
                            title: "React Hooks Deep Dive",
                            mediaUrl: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=300&h=400&fit=crop",
                            mediaType: "image",
                            views: 8900,
                            premium: true,
                            price: 3.99,
                            owner: {
                                username: "ReactGuru",
                                avatar: "https://i.pravatar.cc/150?img=10",
                            },
                            createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
                            category: "React"
                        },
                    ],
                });
            } catch (error) {
                console.error("Failed to fetch premium content:", error);
                toast.error("Failed to load premium content");
            } finally {
                setLoading(false);
            }
        };

        fetchPremiumContent();
    }, [user]);

    const getSortedContent = (content) => {
        const sorted = [...content];
        switch (filterSort) {
            case "newest":
                sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
                break;
            case "oldest":
                sorted.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
                break;
            case "most-viewed":
                sorted.sort((a, b) => (b.views || 0) - (a.views || 0));
                break;
            case "price-low":
                sorted.sort((a, b) => (a.price || 0) - (b.price || 0));
                break;
            case "price-high":
                sorted.sort((a, b) => (b.price || 0) - (a.price || 0));
                break;
            default:
                break;
        }
        return sorted;
    };

    if (loading) {
        return (
            <div className="premium-content-loading">
                <div className="spinner"></div>
                <p>Loading premium content...</p>
            </div>
        );
    }

    const hasVideos = premiumContent.videos && premiumContent.videos.length > 0;
    const hasStories = premiumContent.stories && premiumContent.stories.length > 0;

    const sortedVideos = getSortedContent(premiumContent.videos || []);
    const sortedStories = getSortedContent(premiumContent.stories || []);

    return (
        <div className="premium-content-container">
            {/* Header */}
            <div className="premium-content-header">
                <div className="premium-header-content">
                    <h1>Premium Content</h1>
                    <p>Access exclusive high-quality content from top creators</p>
                </div>
                <div className="premium-badge">
                    <span className="badge-star">✨</span>
                    <span>Premium Member</span>
                </div>
            </div>

            {/* Navigation Tabs */}
            <div className="premium-tabs">
                <button
                    className={`tab-button ${activeTab === "videos" ? "active" : ""}`}
                    onClick={() => setActiveTab("videos")}
                >
                    <span className="tab-icon">🎬</span>
                    Videos ({hasVideos ? sortedVideos.length : 0})
                </button>
                <button
                    className={`tab-button ${activeTab === "stories" ? "active" : ""}`}
                    onClick={() => setActiveTab("stories")}
                >
                    <span className="tab-icon">📖</span>
                    Stories ({hasStories ? sortedStories.length : 0})
                </button>
            </div>

            {/* Filter & Sort */}
            <div className="premium-controls">
                <div className="sort-wrapper">
                    <label htmlFor="sort-select">Sort by:</label>
                    <select
                        id="sort-select"
                        value={filterSort}
                        onChange={(e) => setFilterSort(e.target.value)}
                        className="sort-select"
                    >
                        <option value="newest">Newest First</option>
                        <option value="oldest">Oldest First</option>
                        <option value="most-viewed">Most Viewed</option>
                        <option value="price-low">Price: Low to High</option>
                        <option value="price-high">Price: High to Low</option>
                    </select>
                </div>
            </div>

            {/* Content Grid */}
            <div className="premium-content-grid">
                {activeTab === "videos" && (
                    <>
                        {hasVideos && sortedVideos.length > 0 ? (
                            <div className="premium-videos-grid">
                                {sortedVideos.map((video) => (
                                    <div key={video._id} className="premium-card-wrapper">
                                        <div className="premium-video-card">
                                            <div className="card-image-container">
                                                <img
                                                    src={video.thumbnail}
                                                    alt={video.title}
                                                    className="card-thumbnail"
                                                />
                                                <div className="premium-overlay">
                                                    <span className="premium-badge-large">🔒 PREMIUM</span>
                                                    <span className="duration-badge">{video.duration}</span>
                                                </div>
                                                <div className="card-price-tag">${video.price.toFixed(2)}</div>
                                            </div>
                                            <div className="card-content">
                                                <h3 className="card-title">{video.title}</h3>
                                                <div className="card-creator">
                                                    <img
                                                        src={video.channel.avatar}
                                                        alt={video.channel.name}
                                                        className="creator-avatar"
                                                    />
                                                    <div className="creator-info">
                                                        <p className="creator-name">{video.channel.name}</p>
                                                        <p className="creator-category">{video.category || "Content"}</p>
                                                    </div>
                                                </div>
                                                <div className="card-stats">
                                                    <span className="stat">👁️ {(video.views / 1000).toFixed(1)}K views</span>
                                                    <span className="stat">📅 {new Date(video.createdAt).toLocaleDateString()}</span>
                                                </div>
                                                <button className="card-action-btn">Buy Now</button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="empty-state">
                                <div className="empty-icon">🎬</div>
                                <h3>No Premium Videos Yet</h3>
                                <p>Check back soon for exclusive premium video content!</p>
                            </div>
                        )}
                    </>
                )}

                {activeTab === "stories" && (
                    <>
                        {hasStories && sortedStories.length > 0 ? (
                            <div className="premium-stories-grid">
                                {sortedStories.map((story) => (
                                    <div key={story._id} className="premium-card-wrapper">
                                        <div className="premium-story-card">
                                            <div className="card-image-container">
                                                <img
                                                    src={story.mediaUrl}
                                                    alt={story.title}
                                                    className="card-thumbnail"
                                                />
                                                <div className="premium-overlay">
                                                    <span className="premium-badge-large">🔒 PREMIUM</span>
                                                </div>
                                                <div className="card-price-tag">${story.price.toFixed(2)}</div>
                                            </div>
                                            <div className="card-content">
                                                <h3 className="card-title">{story.title}</h3>
                                                <div className="card-creator">
                                                    <img
                                                        src={story.owner.avatar}
                                                        alt={story.owner.username}
                                                        className="creator-avatar"
                                                    />
                                                    <div className="creator-info">
                                                        <p className="creator-name">@{story.owner.username}</p>
                                                        <p className="creator-category">{story.category || "Story"}</p>
                                                    </div>
                                                </div>
                                                <div className="card-stats">
                                                    <span className="stat">👁️ {(story.views / 1000).toFixed(1)}K views</span>
                                                    <span className="stat">📅 {new Date(story.createdAt).toLocaleDateString()}</span>
                                                </div>
                                                <button className="card-action-btn">Buy Now</button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="empty-state">
                                <div className="empty-icon">📖</div>
                                <h3>No Premium Stories Yet</h3>
                                <p>Check back soon for exclusive premium story content!</p>
                            </div>
                        )}
                    </>
                )}
            </div>

            {/* No Content State */}
            {!hasVideos && !hasStories && (
                <div className="premium-no-content">
                    <div className="no-content-icon">💎</div>
                    <h2>No Premium Content Purchased</h2>
                    <p>Start exploring premium content from top creators to unlock exclusive materials!</p>
                    <button className="explore-btn">Explore Premium Content</button>
                </div>
            )}

            {/* Info Section */}
            <div className="premium-info-section">
                <h3>Why Premium Content?</h3>
                <div className="info-grid">
                    <div className="info-item">
                        <span className="info-icon">🎓</span>
                        <h4>Expert Knowledge</h4>
                        <p>Learn from industry experts and experienced creators</p>
                    </div>
                    <div className="info-item">
                        <span className="info-icon">📈</span>
                        <h4>Advanced Topics</h4>
                        <p>Access in-depth tutorials and advanced techniques</p>
                    </div>
                    <div className="info-item">
                        <span className="info-icon">⚡</span>
                        <h4>High Quality</h4>
                        <p>Professional production with HD quality content</p>
                    </div>
                    <div className="info-item">
                        <span className="info-icon">♾️</span>
                        <h4>Lifetime Access</h4>
                        <p>Watch unlimited times after purchase</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PremiumContent;
