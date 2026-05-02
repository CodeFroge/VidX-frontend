import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";

import VideoCard from "../components/video/VideoCard";
import Loader from "../components/common/Loader";
import { getLikedVideos } from "../services/userService";

const LikedVideos = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLikedVideos = async () => {
      try {
        setLoading(true);
        const data = await getLikedVideos();
        setVideos(data?.videos || []);
      } catch (error) {
        toast.error(
          error?.response?.data?.message || "Failed to load liked videos"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchLikedVideos();
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="p-4">
      <h2 className="text-2xl font-semibold mb-4">Liked Videos</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {videos.length > 0 ? (
          videos.map((video) => <VideoCard key={video._id} video={video} />)
        ) : (
          <p>No liked videos yet.</p>
        )}
      </div>
    </div>
  );
};

export default LikedVideos;
