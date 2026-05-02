import React, { useEffect, useState } from "react";
import {
  getTrendingVideos,
  getVideosByCategory,
} from "../services/videoService";
import VideoCard from "../components/video/VideoCard";
import Loader from "../components/common/Loader";
import { toast } from "react-toastify";
import { getVideoCategories } from "../utils/videoUtils";
import "../styles/pages/Trending.css";

const Trending = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [timeFilter, setTimeFilter] = useState("today");

  useEffect(() => {
    const fetchTrendingVideos = async () => {
      try {
        setLoading(true);
        let data;

        if (selectedCategory === "All") {
          data = await getTrendingVideos({ limit: 50, timeFilter });
        } else {
          data = await getVideosByCategory(selectedCategory, { limit: 50 });
        }

        setVideos(data.videos || data);
      } catch (error) {
        console.error("Failed to fetch trending videos:", error);
        toast.error("Failed to load trending videos");
      } finally {
        setLoading(false);
      }
    };

    fetchTrendingVideos();
  }, [selectedCategory, timeFilter]);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
  };

  const handleTimeFilterChange = (filter) => {
    setTimeFilter(filter);
  };

  if (loading) return <Loader />;

  return (
    <div className="trending-container">
      <div className="trending-header">
        <h2 className="trending-title">Trending</h2>
        <p className="trending-subtitle">
          Discover the most popular videos right now
        </p>
      </div>

      <div className="trending-filters">
        <div className="filter-group">
          <span className="filter-label">Category:</span>
          <button
            className={`filter-btn ${
              selectedCategory === "All" ? "active" : ""
            }`}
            onClick={() => handleCategoryChange("All")}
          >
            All
          </button>
          {getVideoCategories().map((cat) => (
            <button
              key={cat.value}
              className={`filter-btn ${
                selectedCategory === cat.value ? "active" : ""
              }`}
              onClick={() => handleCategoryChange(cat.value)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="filter-group">
          <span className="filter-label">Time:</span>
          {["today", "week", "month", "year"].map((filter) => (
            <button
              key={filter}
              className={`filter-btn ${timeFilter === filter ? "active" : ""}`}
              onClick={() => handleTimeFilterChange(filter)}
            >
              {filter.charAt(0).toUpperCase() + filter.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="trending-content">
        {videos.length > 0 ? (
          <div className="video-grid">
            {videos.map((video, index) => (
              <div key={video._id} className="trending-video-item">
                <span className="rank-badge">#{index + 1}</span>
                <VideoCard video={video} />
              </div>
            ))}
          </div>
        ) : (
          <div className="no-videos">
            <h3>No trending videos found</h3>
            <p>Try changing the filters above</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Trending;
