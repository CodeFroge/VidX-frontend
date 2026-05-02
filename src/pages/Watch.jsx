// Watch.jsx (Updated)
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import VideoPlayer from "../components/video/VideoPlayer";
import VideoList from "../components/video/VideoList";
import CommentList from "../components/comment/CommentList";
import SubscriberButton from "../components/channel/SubscriberButton";
import Loader from "../components/common/Loader";
import {
  getVideoById,
  getAllVideos,
  incrementShares,
} from "../services/videoService";
import { toast } from "react-toastify";
import "../styles/pages/Watch.css";
import {
  getLikesDislikesCount,
  getUserLikeStatus,
  toggleLikeDislike,
} from "../services/likeService";

const Watch = () => {
  const { videoId } = useParams();
  const { user } = useSelector((state) => state.auth);
  const [video, setVideo] = useState(null);
  const [relatedVideos, setRelatedVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [liked, setLiked] = useState(false);
  const [disliked, setDisliked] = useState(false);
  const [likesCount, setLikesCount] = useState(0);
  const [sharesCount, setSharesCount] = useState(0);
  const [readMore, setReadMore] = useState(false);

  useEffect(() => {
    const fetchVideoData = async () => {
      try {
        setLoading(true);
        const videoData = await getVideoById(videoId);
        setVideo(videoData);
        setSharesCount(videoData?.shareCount || 0);

        // ✅ Get like/dislike counts from Like model
        const countData = await getLikesDislikesCount("Video", videoId);
        setLikesCount(countData.likes); // this is the actual count

        // ✅ Check if user has liked/disliked
        if (user) {
          const status = await getUserLikeStatus("Video", videoId);
          setLiked(status.type === "like");
          setDisliked(status.type === "dislike");
        }

        const relatedData = await getAllVideos({
          category: videoData.category,
          limit: 10,
        });
        setRelatedVideos(relatedData.videos || relatedData);
      } catch (error) {
        toast.error("Failed to load video. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    if (videoId) fetchVideoData();
  }, [videoId, user]);

  const handleLike = async () => {
    if (!user) return toast.error("Please login to like videos");

    try {
      await toggleLikeDislike({
        targetType: "Video",
        targetId: videoId,
        type: "like",
      });
      const [countData, status] = await Promise.all([
        getLikesDislikesCount("Video", videoId),
        getUserLikeStatus("Video", videoId),
      ]);
      setLikesCount(countData.likes || 0);
      setLiked(status.type === "like");
      setDisliked(status.type === "dislike");
    } catch {
      toast.error("Failed to like video");
    }
  };

  const handleDislike = async () => {
    if (!user) return toast.error("Please login to dislike videos");

    try {
      await toggleLikeDislike({
        targetType: "Video",
        targetId: videoId,
        type: "dislike",
      });
      const [countData, status] = await Promise.all([
        getLikesDislikesCount("Video", videoId),
        getUserLikeStatus("Video", videoId),
      ]);
      setLikesCount(countData.likes || 0);
      setLiked(status.type === "like");
      setDisliked(status.type === "dislike");
    } catch {
      toast.error("Failed to dislike video");
    }
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      const data = await incrementShares(videoId);
      setSharesCount(data?.shareCount || sharesCount + 1);
      toast.success("Link copied to clipboard!");
    } catch {
      toast.error("Failed to share video");
    }
  };

  if (loading || !video) return <Loader />;

  const shortDescription = video.description?.substring(0, 200);

  return (
    <div className="watch-page">
      <div className="watch-content">
        <div className="video-section">
          <VideoPlayer
            videoUrl={video.videoUrl}
            thumbnailUrl={video.thumbnailUrl}
          />

          <h2 className="video-title">{video.title}</h2>

          <div className="video-meta">
            <span className="views-date">
              {video.views} views •{" "}
              {new Date(video.createdAt).toLocaleDateString()}
            </span>

            <div className="action-buttons">
              <button
                className={`icon-button ${liked ? "active" : ""}`}
                onClick={handleLike}
              >
                <i className="bi bi-hand-thumbs-up-fill"></i>
                <span>{likesCount}</span>
              </button>
              <button
                className={`icon-button ${disliked ? "active" : ""}`}
                onClick={handleDislike}
              >
                <i className="bi bi-hand-thumbs-down-fill"></i>
              </button>
              <button className="icon-button" onClick={handleShare}>
                <i className="bi bi-share-fill"></i>
                <span>{sharesCount}</span>
              </button>
              <button className="icon-button">
                <i className="bi bi-three-dots"></i>
              </button>
            </div>
          </div>

          <div className="channel-section">
            <div className="channel-info">
              <img
                src={video.uploader?.avatar || "/default-avatar.jpg"}
                alt={video.uploader?.username || "Channel"}
                className="channel-avatar"
              />
              <div>
                <h4>{video.uploader?.username || "Unknown Channel"}</h4>
                <p>{video.uploader?.subscribersCount || 0} subscribers</p>
              </div>
            </div>

            <SubscriberButton
              channelId={video.uploader?._id}
              channelName={video.uploader?.username}
              subscribersCount={video.uploader?.subscribersCount}
            />
          </div>

          {video.description && (
            <div className="video-description">
              <p>
                {readMore ? video.description : shortDescription}
                {video.description.length > 200 && (
                  <button
                    className="read-more-btn"
                    onClick={() => setReadMore((prev) => !prev)}
                  >
                    {readMore ? " Show less" : "... Read more"}
                  </button>
                )}
              </p>
            </div>
          )}
          <CommentList targetId={video._id} targetType="Video" />
        </div>

        <aside className="related-videos">
          <h4>Related Videos</h4>
          <VideoList videos={relatedVideos.filter((v) => v._id !== videoId)} />
        </aside>
      </div>
    </div>
  );
};

export default Watch;
