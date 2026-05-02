import React from "react";

const StoryPlayer = ({ story, onClose }) => {
  const isVideo = story.mediaType === "video";
  const isImage = story.mediaType === "image";

  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50">
      <div className="relative w-[90%] max-w-md">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-white text-xl font-bold z-10"
          aria-label="Close"
        >
          <i className="bi bi-x-lg"></i>
        </button>

        {isVideo && (
          <video
            controls
            autoPlay
            className="w-full h-auto rounded-lg shadow-lg"
          >
            <source src={story.mediaUrl} type="video/mp4" />
            Your browser does not support video playback.
          </video>
        )}

        {isImage && (
          <img
            src={story.mediaUrl}
            alt={story.title}
            className="w-full h-auto rounded-lg shadow-lg object-contain"
            onError={(e) => {
              e.target.src =
                "https://via.placeholder.com/300x500?text=No+Image";
            }}
          />
        )}

        <p className="text-white text-sm mt-2 text-center">{story.title}</p>
      </div>
    </div>
  );
};

export default StoryPlayer;
