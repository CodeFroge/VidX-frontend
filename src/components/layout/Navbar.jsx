// src/components/layout/Navbar.jsx
import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../../redux/slices/authSlice";
import { searchVideos } from "../../services/videoService";
import { toast } from "react-toastify";
import "../../styles/layout/navbar.css";

const Navbar = ({ onToggleSidebar }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const { user, token } = useSelector((state) => state.auth);

  // ✅ Proper authentication check
  const isAuthenticated = !!token && !!user;
  console.log(isAuthenticated)
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [searching, setSearching] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileSearchVisible, setMobileSearchVisible] = useState(false);

  const dropdownRef = useRef(null);
  const searchRef = useRef(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowSearchResults(false);
      }
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Clear search when navigating
  useEffect(() => {
    setSearchQuery("");
    setShowSearchResults(false);
  }, [location.pathname]);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    try {
      setSearching(true);
      const results = await searchVideos(searchQuery);
      setSearchResults(results.videos || results);
      setShowSearchResults(true);
    } catch (error) {
      console.error("Search failed:", error);
      toast.error("Search failed. Please try again.");
    } finally {
      setSearching(false);
    }
  };

  const handleSearchInputChange = (e) => {
    setSearchQuery(e.target.value);

    if (e.target.value.trim()) {
      clearTimeout(searchRef.current?.timeout);
      searchRef.current.timeout = setTimeout(() => {
        handleSearch(e);
      }, 500);
    } else {
      setShowSearchResults(false);
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    setDropdownOpen(false);
    navigate("/");
    toast.success("Logged out successfully");
  };

  const handleVideoClick = (videoId) => {
    setShowSearchResults(false);
    setSearchQuery("");
    navigate(`/watch/${videoId}`);
  };

  return (
    <nav className="navbar fixed-top navbar-expand-lg py-2 px-3 d-flex justify-content-between">
      <div className="navbar__left">
        <button className="menu-btn" onClick={onToggleSidebar}>
          <i className="bi bi-list"></i>
        </button>
        <Link to="/" className="navbar__logo">
          <i className="bi bi-play-btn-fill"></i> Revelation
        </Link>
      </div>

      <div className={`navbar__center ${mobileSearchVisible ? "show" : ""}`}>
        <form onSubmit={handleSearch} ref={searchRef} className="search-form">
          <input
            type="text"
            placeholder="Search videos..."
            className="navbar__search"
            value={searchQuery}
            onChange={handleSearchInputChange}
          />
          <button type="submit" className="search-btn" disabled={searching}>
            {searching ? (
              <i className="bi bi-hourglass-split"></i>
            ) : (
              <i className="bi bi-search"></i>
            )}
          </button>

          {showSearchResults && searchResults.length > 0 && (
            <div className="search-results">
              {searchResults.slice(0, 5).map((video) => (
                <div
                  key={video._id}
                  className="search-result-item"
                  onClick={() => handleVideoClick(video._id)}
                >
                  <img
                    src={
                      video.thumbnailUrl ||
                      "https://via.placeholder.com/60x45"
                    }
                    alt={video.title}
                    className="search-result-thumbnail"
                  />
                  <div className="search-result-info">
                    <h6>{video.title}</h6>
                    <p>{video.uploader?.username || "Unknown Channel"}</p>
                  </div>
                </div>
              ))}

              {searchResults.length > 5 && (
                <div className="search-result-more">
                  <Link to={`/search?q=${encodeURIComponent(searchQuery)}`}>
                    View all {searchResults.length} results
                  </Link>
                </div>
              )}
            </div>
          )}
        </form>
      </div>

      <div className="navbar__right">
        <div
          className="mobile-search-icon"
          onClick={() => setMobileSearchVisible(!mobileSearchVisible)}
        >
          <i className="bi bi-search"></i>
        </div>

        {isAuthenticated ? (
          <>
            {/* only creators (and admins) see the upload icon */}
            {(user?.role === "creator" || user?.role === "admin") && isAuthenticated && (
              <Link to="/upload" className="nav-icon upload-icon">
                <i className="bi bi-camera-video"></i>
              </Link>
            )}

            <i className="bi bi-bell-fill nav-icon"></i>

            <div className="dropdown" ref={dropdownRef}>
              <img
                src={
                  user?.avatar
                    ? user.avatar.startsWith("http")
                      ? user.avatar
                      : `${import.meta.env.VITE_API_URL}${user.avatar}`
                    : "/default-avatar.jpg"
                }
                alt="User Avatar"
                className="user-avatar"
                onClick={() => setDropdownOpen(!dropdownOpen)}
              />

              {dropdownOpen && (
                <div className="dropdown-menu show">
                  <Link
                    to="/profile"
                    className="dropdown-item"
                    onClick={() => setDropdownOpen(false)}
                  >
                    <i className="bi bi-person"></i> Profile
                  </Link>

                  <Link
                    to="/studio"
                    className="dropdown-item"
                    onClick={() => setDropdownOpen(false)}
                  >
                    <i className="bi bi-gear"></i> Studio
                  </Link>

                  <Link
                    to="/settings"
                    className="dropdown-item"
                    onClick={() => setDropdownOpen(false)}
                  >
                    <i className="bi bi-sliders"></i> Settings
                  </Link>

                  <hr className="dropdown-divider" />

                  <button onClick={handleLogout} className="dropdown-item">
                    <i className="bi bi-box-arrow-right"></i> Logout
                  </button>
                </div>
              )}
            </div>
          </>
        ) : (
          <>
            <Link to="/login" className="btn btn-sm me-2 btn-outline-light">
              Login
            </Link>
            <Link to="/register" className="btn btn-sm btn-outline-light">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
