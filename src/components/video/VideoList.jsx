import React from 'react';
import VideoCard from './VideoCard';
import "../../styles/video/VideoList.css";

const VideoList = ({ videos }) => {
  return (
    <div className="video-list">
      {videos.map((video) => (
        <VideoCard key={video._id} video={video} compact />
      ))}
    </div>
  );
};

export default VideoList;
