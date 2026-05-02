// src/components/layout/Sidebar.jsx
import React from "react";
import { NavLink } from "react-router-dom";
import "../../styles/layout/sidebar.css"; // Keep your existing styles

const Sidebar = ({ isOpen, onClose, role }) => {
  return (
    <aside className={`sidebar ${isOpen ? "open" : ""}`}>
      <div className="sidebar__content">
        <div className="sidebar__scrollable">
          {/* Common to all roles */}
          <NavLink to="/" className="sidebar__item" onClick={onClose}>
            <i className="bi bi-house-door-fill"></i> Home
          </NavLink>
          <NavLink to="/trending" className="sidebar__item" onClick={onClose}>
            <i className="bi bi-fire"></i> Trending
          </NavLink>
          <NavLink
            to="/subscriptions"
            className="sidebar__item"
            onClick={onClose}
          >
            <i className="bi bi-collection-play"></i> Subscriptions
          </NavLink>
          <NavLink to="/library" className="sidebar__item" onClick={onClose}>
            <i className="bi bi-folder-fill"></i> Library
          </NavLink>
          <NavLink to="/history" className="sidebar__item" onClick={onClose}>
            <i className="bi bi-clock-history"></i> History
          </NavLink>

          {/* Divider */}
          <hr className="sidebar__divider" />

          {/* Guest */}
          {role === "guest" && (
            <>
              <div className="sidebar__section">Explore</div>
              <NavLink
                to="/explore"
                className="sidebar__item"
                onClick={onClose}
              >
                <i className="bi bi-compass"></i> Explore
              </NavLink>
              <NavLink
                to="/top-creators"
                className="sidebar__item"
                onClick={onClose}
              >
                <i className="bi bi-star"></i> Top Creators
              </NavLink>
              <NavLink to="/about" className="sidebar__item" onClick={onClose}>
                <i className="bi bi-info-circle"></i> About Us
              </NavLink>
              <NavLink
                to="/contact"
                className="sidebar__item"
                onClick={onClose}
              >
                <i className="bi bi-envelope"></i> Contact
              </NavLink>
            </>
          )}

          {/* User */}
          {role === "user" && (
            <>
              <div className="sidebar__section">User</div>
              <NavLink to="/liked" className="sidebar__item" onClick={onClose}>
                <i className="bi bi-hand-thumbs-up-fill"></i> Liked Videos
              </NavLink>
              <NavLink
                to="/watch-later"
                className="sidebar__item"
                onClick={onClose}
              >
                <i className="bi bi-clock"></i> Watch Later
              </NavLink>
              <NavLink to="/premium" className="sidebar__item" onClick={onClose}>
                <i className="bi bi-star-fill"></i> Premium Content
              </NavLink>
            </>
          )}

          {/* Creator */}
          {role === "creator" && (
            <>
              <div className="sidebar__section">Creator</div>
              <NavLink to="/studio" className="sidebar__item" onClick={onClose}>
                <i className="bi bi-camera-video-fill"></i> Studio
              </NavLink>
              <NavLink to="/upload" className="sidebar__item" onClick={onClose}>
                <i className="bi bi-upload"></i> Upload
              </NavLink>
              <NavLink
                to="/analytics"
                className="sidebar__item"
                onClick={onClose}
              >
                <i className="bi bi-bar-chart-line"></i> Analytics
              </NavLink>
              <NavLink to="/premium" className="sidebar__item" onClick={onClose}>
                <i className="bi bi-star-fill"></i> Premium Content
              </NavLink>
            </>
          )}

          {/* Admin */}
          {role === "admin" && (
            <>
              <div className="sidebar__section">Admin</div>
              <NavLink
                to="/admin/dashboard"
                className="sidebar__item"
                onClick={onClose}
              >
                <i className="bi bi-speedometer2"></i> Dashboard
              </NavLink>
              <NavLink
                to="/admin/users"
                className="sidebar__item"
                onClick={onClose}
              >
                <i className="bi bi-people"></i> Manage Users
              </NavLink>
              <NavLink
                to="/admin/reports"
                className="sidebar__item"
                onClick={onClose}
              >
                <i className="bi bi-flag-fill"></i> Reports
              </NavLink>
              <NavLink to="/premium" className="sidebar__item" onClick={onClose}>
                <i className="bi bi-star-fill"></i> Premium Content
              </NavLink>
            </>
          )}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
