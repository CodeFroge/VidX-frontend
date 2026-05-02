// src/components/video/VideoPlayer.jsx
import React, { useEffect, useRef, useState } from "react";
import "../../styles/components/videoPlayer.css";

const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
};

const VideoPlayer = ({ videoUrl, thumbnailUrl }) => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [volume, setVolume] = useState(0.5);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [showMenu, setShowMenu] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    video.volume = volume;
    video.muted = isMuted;

    const handleTimeUpdate = () => {
      setCurrentTime(video.currentTime);
      setProgress((video.currentTime / video.duration) * 100);
    };

    const handleLoadedData = () => {
      setDuration(video.duration);
      setIsLoading(false);
    };

    const handleEnded = () => setIsPlaying(false);

    video.addEventListener("timeupdate", handleTimeUpdate);
    video.addEventListener("loadeddata", handleLoadedData);
    video.addEventListener("ended", handleEnded);

    video
      .play()
      .then(() => setIsPlaying(true))
      .catch((err) => console.warn("Autoplay blocked:", err));

    return () => {
      video.removeEventListener("timeupdate", handleTimeUpdate);
      video.removeEventListener("loadeddata", handleLoadedData);
      video.removeEventListener("ended", handleEnded);
    };
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (video.paused) {
      video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    video.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleVolumeChange = (e) => {
    const newVol = parseFloat(e.target.value);
    videoRef.current.volume = newVol;
    setVolume(newVol);
    setIsMuted(newVol === 0);
  };

  const handleProgressChange = (e) => {
    const newTime = (e.target.value / 100) * duration;
    videoRef.current.currentTime = newTime;
    setProgress(e.target.value);
  };

  const toggleFullscreen = () => {
    const container = videoRef.current.parentElement;
    if (!document.fullscreenElement) {
      container.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const toggleMenu = () => setShowMenu(!showMenu);

  return (
    <div className="video-container">
      {isLoading && (
        <div className="video-loading-overlay">
          <div className="spinner" />
        </div>
      )}

      <div className="video-wrapper">
        <video
          ref={videoRef}
          src={videoUrl}
          poster={thumbnailUrl}
          className="video"
          muted={isMuted}
          autoPlay
          onClick={togglePlay}
          onWaiting={() => setIsLoading(true)}
          onPlaying={() => setIsLoading(false)}
        />
      </div>

      <div className="controls">
        <input
          type="range"
          className="progress-bar"
          min="0"
          max="100"
          value={progress}
          onChange={handleProgressChange}
        />

        <div className="bottom-controls">
          <div className="left-controls">
            <button onClick={togglePlay}>
              <i
                className={`bi ${isPlaying ? "bi-pause-fill" : "bi-play-fill"}`}
              />
            </button>
            <button onClick={toggleMute}>
              <i
                className={`bi ${
                  isMuted || volume === 0
                    ? "bi-volume-mute-fill"
                    : "bi-volume-up-fill"
                }`}
              />
            </button>
            <input
              type="range"
              className="volume-slider"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={handleVolumeChange}
            />
            <span className="time">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </div>

          <div className="right-controls">
            <button onClick={toggleMenu}>
              <i className="bi bi-three-dots-vertical" />
            </button>
            {showMenu && (
              <div className="video-menu">
                <div className="menu-item">Quality</div>
                <div className="menu-item">Playback speed</div>
                <div className="menu-item">Report</div>
              </div>
            )}
            <button onClick={toggleFullscreen}>
              <i
                className={`bi ${
                  isFullscreen ? "bi-fullscreen-exit" : "bi-fullscreen"
                }`}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;
