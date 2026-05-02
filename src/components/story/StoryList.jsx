import React, { useState } from "react";
import StoryCard from "./StoryCard";
import StoryPlayer from "./StoryPlayer";
import "../../styles/story/StoryList.css"; // Optional CSS import

const StoryList = ({ stories }) => {
  const [selectedStory, setSelectedStory] = useState(null);

  const handleStoryClick = (story) => {
    setSelectedStory(story);
  };

  return (
    <div className="story-list">
      <div className="story-scroll-wrapper">
        {stories.map((story) => (
          <div className="story-card-wrapper" key={story._id}>
            <StoryCard story={story} onClick={handleStoryClick} />
          </div>
        ))}
      </div>

      {selectedStory && (
        <StoryPlayer
          story={selectedStory}
          onClose={() => setSelectedStory(null)}
        />
      )}
    </div>
  );
};

export default StoryList;
