import React from 'react';
import ChannelCard from '../components/channel/ChannelCard';
import VideoCard from '../components/video/VideoCard';

const channelVideos = [
  {
    _id: 'v10',
    title: 'Full-Stack App with MERN',
    thumbnail: 'https://i.ytimg.com/vi/7CqJlxBYj-M/maxresdefault.jpg',
    views: 150000,
    duration: '35:22',
    channel: {
      name: 'TechyDev',
      avatar: 'https://i.pravatar.cc/150?img=15',
    },
  },
  {
    _id: 'v11',
    title: 'Deploy React + Node to Vercel',
    thumbnail: 'https://i.ytimg.com/vi/pYI-UStZB6A/maxresdefault.jpg',
    views: 80000,
    duration: '12:45',
    channel: {
      name: 'TechyDev',
      avatar: 'https://i.pravatar.cc/150?img=15',
    },
  },
];

const Channel = () => {
  const channelData = {
    name: 'TechyDev',
    avatar: 'https://i.pravatar.cc/150?img=15',
    banner: 'https://i.imgur.com/qL7v7lF.jpg',
    subscribers: '240K',
    description: 'Tutorials on Web Dev, React, MERN Stack, and more!',
  };

  return (
    <div className="p-4">
      <ChannelCard channel={channelData} />

      <h3 className="text-xl font-semibold mt-6 mb-3">Uploads</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {channelVideos.map(video => (
          <VideoCard key={video._id} video={video} />
        ))}
      </div>
    </div>
  );
};

export default Channel;
