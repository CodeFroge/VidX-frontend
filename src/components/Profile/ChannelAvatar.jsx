// src/components/channel/ChannelAvatar.jsx
import React from "react";
import "../../styles/components/channelAvatar.css";

const ChannelAvatar = ({ channel }) => {
  return (
    <div className="channel-avatar">
      <img src={channel.avatar} alt={channel.name} />
      <span>{channel.name}</span>
    </div>
  );
};

export default ChannelAvatar;
