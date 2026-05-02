import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import VideoCard from "../components/video/VideoCard";
import StoryList from "../components/story/StoryList";
import Loader from "../components/common/Loader";
import { getAllVideos } from "../services/videoService";
import {
  fetchVideosStart,
  fetchVideosSuccess,
  fetchVideosFailure,
} from "../redux/slices/videoSlice";
import { getPublicStories } from "../redux/slices/storySlice";
import "../styles/pages/Home.css";

const Home = () => {
  const dispatch = useDispatch();
  const { videos, loading: videoLoading, error: videoError } = useSelector(
    (state) => state.videos
  );
  const { stories, loading: storyLoading } = useSelector(
    (state) => state.story
  );
  useEffect(() => {
    const fetchData = async () => {
      try {
        dispatch(fetchVideosStart());
        console.log("🎬 Fetching videos for unauthenticated user...");
        const videosData = await getAllVideos({ limit: 20 });
        console.log("✅ Videos fetched successfully:", videosData);

        if (!videosData || !videosData.videos) {
          console.error("❌ Unexpected response structure:", videosData);
          throw new Error("Invalid video data structure");
        }

        console.log(`📹 Total videos received: ${videosData.videos.length}`);
        dispatch(fetchVideosSuccess(videosData.videos));
      } catch (error) {
        console.error("❌ Error fetching videos:", error);
        console.error("📊 Error details:", {
          message: error.message,
          status: error.response?.status,
          data: error.response?.data,
          fullError: error
        });
        dispatch(fetchVideosFailure(error.message || "Failed to fetch videos"));
      }

      // ✅ Always fetch public stories (no token check)
      try {
        console.log("📖 Fetching public stories...");
        const result = await dispatch(getPublicStories());
        console.log("✅ Stories fetched result:", result);
      } catch (storyError) {
        console.error("⚠️ Error fetching stories:", storyError);
      }
    };

    fetchData();
  }, [dispatch]); // ✅ Remove token from dependencies

  if (videoLoading || storyLoading) return <Loader />;

  const categories = [
    { name: "All" },
    { name: "Education" },
    { name: "Technology" },
    { name: "Music" },
    { name: "Comedy" },
    { name: "Gaming" },
    { name: "News" },
    { name: "Sports" },
    { name: "React" },
    { name: "Movies" },
    { name: "Story" },
  ];

  return (
    <div className="home-container">
      <div className="category-scroll-bar">
        {categories.map((category) => (
          <Link
            key={category.name}
            to={`/category/${category.name}`}
            className="category-chip"
          >
            {category.name}
          </Link>
        ))}
      </div>

      {stories.length > 0 && (
        <>
          <h2 className="section-title">Stories</h2>
          <StoryList stories={stories} />
        </>
      )}

      <h2 className="section-title">Latest Videos</h2>
      <div className="video-grid">
        {videoError && (
          <div style={{
            padding: "20px",
            backgroundColor: "#ffebee",
            color: "#c62828",
            borderRadius: "8px",
            marginBottom: "20px",
            gridColumn: "1 / -1"
          }}>
            <strong>❌ Error loading videos:</strong> {videoError}
          </div>
        )}
        {videos.length > 0 ? (
          videos.map((video) => <VideoCard key={video._id} video={video} />)
        ) : (
          <p>No videos available</p>
        )}
      </div>
    </div>
  );
};

export default Home;
