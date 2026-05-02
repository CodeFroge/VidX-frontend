// src/components/Profile/ChannelTabs.jsx
import React, { useState } from "react";

const ChannelTabs = () => {
  const [active, setActive] = useState("videos");

  return (
    <div>
      <ul className="nav nav-tabs">
        <li className="nav-item">
          <button
            className={`nav-link ${active === "videos" ? "active" : ""}`}
            onClick={() => setActive("videos")}
          >
            Videos
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${active === "playlists" ? "active" : ""}`}
            onClick={() => setActive("playlists")}
          >
            Playlists
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${active === "about" ? "active" : ""}`}
            onClick={() => setActive("about")}
          >
            About
          </button>
        </li>
      </ul>

      <div className="tab-content mt-3">
        {active === "videos" && <div>🎥 User's uploaded videos...</div>}
        {active === "playlists" && <div>📁 Playlist list will show here...</div>}
        {active === "about" && (
          <div>
            <p>👋 Hello! I'm a full-stack developer specializing in React & Node.js...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChannelTabs;
