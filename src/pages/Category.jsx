import React from "react";
import VideoCard from "../components/video/VideoCard";
import { useParams } from "react-router-dom";
import "../styles/pages/Category.css";

const mockCategoryVideos = [
  {
    _id: "v30",
    title: "React Hooks Explained Simply",
    thumbnail: "https://i.ytimg.com/vi/f687hBjwFcM/maxresdefault.jpg",
    views: 134000,
    duration: "14:03",
    channel: {
      name: "CodeSimplified",
      avatar: "https://i.pravatar.cc/150?img=31",
    },
  },
  {
    _id: "v31",
    title: "React vs Angular vs Vue - Comparison",
    thumbnail: "https://i.ytimg.com/vi/6stlCkUDG_s/maxresdefault.jpg",
    views: 89000,
    duration: "18:27",
    channel: {
      name: "CodeSimplified",
      avatar: "https://i.pravatar.cc/150?img=31",
    },
  },
];

const Category = () => {
  const { categoryName } = useParams();

  return (
    <div className="category-container">
      <h2 className="category-title">
        Category: <span className="category-highlight">{categoryName}</span>
      </h2>

      <h2 className="section-title">Top Videos</h2>
      <div className="video-grid">
        {mockCategoryVideos.map((video) => (
          <VideoCard key={video._id} video={video} />
        ))}
      </div>
    </div>
  );
};

export default Category;
