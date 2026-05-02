import React from 'react';
import { Link } from 'react-router-dom';

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:7841";

// Helper function to normalize image URLs
const normalizeImageUrl = (imageUrl) => {
  if (!imageUrl) return 'https://i.pravatar.cc/100?img=default';
  if (imageUrl.startsWith("http")) return imageUrl;
  return `${BASE_URL}/${imageUrl.replace(/^\/?uploads/, "uploads")}`;
};

const ChannelCard = ({ channel }) => {
  return (
    <div className="bg-white shadow rounded-lg p-4 hover:shadow-md transition">
      <Link to={`/channel/${channel._id}`} className="flex items-center gap-4">
        <img
          src={normalizeImageUrl(channel.avatar || channel.profileImage)}
          alt={channel.name}
          className="w-16 h-16 rounded-full object-cover"
          onError={(e) => (e.target.src = 'https://i.pravatar.cc/100?img=default')}
        />
        <div>
          <h3 className="text-base font-semibold">{channel.name}</h3>
          <p className="text-xs text-gray-500">{channel.subscribers} subscribers</p>
        </div>
      </Link>
    </div>
  );
};

export default ChannelCard;
