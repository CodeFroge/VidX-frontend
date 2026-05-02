import "../styles/pages/watchLater.css";
import VideoCard from "../components/video/VideoCard";

const WatchLater = () => {
  return (
    <div className="watch-later">
      <h2>Watch Later</h2>

      <div className="video-grid">
        {[...Array(8)].map((_, i) => (
          <VideoCard key={i} />
        ))}
      </div>
    </div>
  );
};

export default WatchLater;
