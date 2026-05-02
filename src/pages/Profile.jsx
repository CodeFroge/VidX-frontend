// 📁 src/pages/Profile.jsx
import React, { useEffect, useState } from "react";
import "../styles/pages/Profile.css";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  getMyProfile,
  updateProfile,
  getUserContent,
} from "../services/userService";
import { deleteVideo, updateVideo } from "../services/videoService";
import { deleteStory, updateStory } from "../services/storyService";
import { loginSuccess } from "../redux/slices/authSlice";
import CreateChannelForm from "../components/channel/CreateChannelForm";
import { toast } from "react-toastify";

const Profile = () => {
  const BASE_URL = import.meta.env.VITE_API_URL || "";
  const { user, token } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("videos");
  const [userContent, setUserContent] = useState({ videos: [], stories: [] });

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    about: "",
    image: "",
    coverImage: "",
    subscribersCount: 0,
    joinedDate: "",
    password: "",
  });

  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedCoverImage, setSelectedCoverImage] = useState(null);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [deleteItem, setDeleteItem] = useState({ type: "", id: "" });
  const [editItem, setEditItem] = useState({ type: "", data: {} });
  const [showChannelForm, setShowChannelForm] = useState(false);

  const formatViews = (views = 0) => `${Number(views).toLocaleString()} views`;
  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  const getMediaUrl = (url, fallback = "/default-thumbnail.jpg") => {
    if (!url) return fallback;
    if (url.startsWith("http")) return url;
    return `${BASE_URL}/${url.replace(/^\/?uploads/, "uploads")}`;
  };

  // ================= FETCH PROFILE =================
  useEffect(() => {
    const fetchProfileAndContent = async () => {
      try {
        const profile = await getMyProfile();

        // normalize field names returned by the server
        setFormData({
          username: profile.username || "",
          email: profile.email || "",
          about: profile.bio || "",
          image: profile.avatar || profile.image || "",
          coverImage: profile.coverImage || "",
          subscribersCount: profile.subscribersCount || 0,
          joinedDate: profile.createdAt ? new Date(profile.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long' }) : "",
          password: "",
        });

        const content = await getUserContent(profile._id);
        setUserContent(content);
      } catch (err) {
        console.error("Failed to fetch profile or content:", err);
      }
    };

    fetchProfileAndContent();
  }, []);

  // ================= HANDLE INPUT =================
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    setSelectedImage(e.target.files[0]);
  };

  const handleCoverImageChange = (e) => {
    setSelectedCoverImage(e.target.files[0]);
  };

  // ================= UPDATE PROFILE =================
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const form = new FormData();
      // field names must match what userController expects
      form.append("username", formData.username);
      form.append("email", formData.email);
      form.append("bio", formData.about);

      if (selectedImage) {
        form.append("avatar", selectedImage);
      }
      if (selectedCoverImage) {
        form.append("coverImage", selectedCoverImage);
      }

      if (formData.password) {
        form.append("password", formData.password);
      }

      const response = await updateProfile(form);

      // update redux store with the fresh user object; token is unchanged
      dispatch(
        loginSuccess({
          user: response.user,
          token: token, // keep existing token (should already be in state)
        })
      );


      setIsModalOpen(false);
    } catch (err) {
      console.error("Failed to update profile:", err);
    }
  };

  // ================= DELETE =================
  const openDeleteModal = (type, id) => {
    setDeleteItem({ type, id });
    setShowDeleteModal(true);
  };

  const handleDelete = async () => {
    try {
      if (deleteItem.type === "video") {
        await deleteVideo(deleteItem.id);
        setUserContent((prev) => ({
          ...prev,
          videos: prev.videos.filter((v) => v._id !== deleteItem.id),
        }));
        toast.success("Video deleted successfully");
      } else if (deleteItem.type === "story") {
        await deleteStory(deleteItem.id);
        setUserContent((prev) => ({
          ...prev,
          stories: prev.stories.filter((s) => s._id !== deleteItem.id),
        }));
        toast.success("Story deleted successfully");
      }
      setShowDeleteModal(false);
    } catch (err) {
      console.error("Delete failed:", err);
      toast.error(err?.response?.data?.message || "Delete failed");
    }
  };

  // ================= EDIT VIDEO/STORY =================
  const openEditModal = (type, data) => {
    setEditItem({ type, data });
    setShowEditModal(true);
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editItem.type === "video") {
        const updatedVideo = await updateVideo(editItem.data._id, {
          title: editItem.data.title,
          description: editItem.data.description || "",
        });

        setUserContent((prev) => ({
          ...prev,
          videos: prev.videos.map((video) =>
            video._id === editItem.data._id ? { ...video, ...updatedVideo } : video
          ),
        }));
        toast.success("Video updated successfully");
      } else {
        const updatedStory = await updateStory(editItem.data._id, {
          title: editItem.data.title,
          content: editItem.data.content || "",
          visibility: editItem.data.visibility || "public",
          mediaType: editItem.data.mediaType,
          mediaUrl: editItem.data.mediaUrl,
        });

        setUserContent((prev) => ({
          ...prev,
          stories: prev.stories.map((story) =>
            story._id === editItem.data._id ? { ...story, ...updatedStory } : story
          ),
        }));
        toast.success("Story updated successfully");
      }

      setShowEditModal(false);
      setEditItem({ type: "", data: {} });
    } catch (err) {
      console.error("Edit failed:", err);
      toast.error(err?.response?.data?.message || "Update failed");
    }
  };

  return (
    <div className="yt-profile-page">
      <div className="yt-profile-banner" style={{ backgroundImage: selectedCoverImage ? `url(${URL.createObjectURL(selectedCoverImage)})` : formData.coverImage ? `url(${formData.coverImage})` : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      </div>

      <div className="yt-profile-details">
        <img
          src={
            selectedImage
              ? URL.createObjectURL(selectedImage)
              : formData.image
                ? formData.image.startsWith("http")
                  ? formData.image
                  : `${import.meta.env.VITE_API_URL}${formData.image}`
                : "/default-avatar.jpg"
          }
          alt="avatar"
          className="yt-profile-avatar"
        />

        <div className="yt-profile-meta">
          <h2>{formData.username}</h2>
          <p>{formData.email}</p>
          <p className="yt-about">{formData.about || "No bio yet."}</p>
          <p className="yt-subscribers">
            {formData.subscribersCount} subscribers • Joined {formData.joinedDate}
          </p>
        </div>

        <button className="yt-edit-btn" onClick={() => setIsModalOpen(true)}>
          Edit Profile
        </button>

        {user && (user.role === "creator" || user.role === "admin") && user.channel && (
          <button
            className="yt-edit-btn channel-studio-btn"
            onClick={() => navigate("/channel-studio")}
          >
            📊 Channel Studio
          </button>
        )}

        {user && user.role === "user" && (
          <button
            className="yt-create-channel-btn"
            onClick={() => setShowChannelForm(true)}
          >
            Create Channel
          </button>
        )}

        {/* channel creation modal */}
        {showChannelForm && (
          <div
            className="yt-modal-backdrop"
            onClick={() => setShowChannelForm(false)}
          >
            <div
              className="yt-modal"
              onClick={(e) => e.stopPropagation()}
            >
              <CreateChannelForm closeModal={() => setShowChannelForm(false)} />
            </div>
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="yt-profile-tabs">
        <button className={activeTab === "videos" ? "active" : ""} onClick={() => setActiveTab("videos")}>Videos</button>
        <button className={activeTab === "stories" ? "active" : ""} onClick={() => setActiveTab("stories")}>Stories</button>
        <button className={activeTab === "about" ? "active" : ""} onClick={() => setActiveTab("about")}>About</button>
      </div>

      {/* Tab Content */}
      <div className="yt-profile-content">
        {activeTab === "videos" && (
          <div className="yt-videos-grid">
            {userContent.videos && userContent.videos.length > 0 ? (
              userContent.videos.map((video) => (
                <div key={video._id} className="yt-video-card">
                  <div className="yt-video-thumb-wrap">
                    <img
                      src={getMediaUrl(video.thumbnailUrl)}
                      alt={video.title}
                      onError={(e) => {
                        e.target.src = "/default-thumbnail.jpg";
                      }}
                    />
                    <span className="yt-video-duration">
                      {video.duration || "0:00"}
                    </span>
                  </div>
                  <div className="yt-video-body">
                    <h3>{video.title}</h3>
                    <p>{`${formatViews(video.views)} � ${formatDate(video.createdAt)}`}</p>
                  </div>
                  <div className="yt-video-actions">
                    <button
                      className="yt-card-btn yt-card-btn-edit"
                      onClick={() => openEditModal("video", video)}
                    >
                      Edit
                    </button>
                    <button
                      className="yt-card-btn yt-card-btn-delete"
                      onClick={() => openDeleteModal("video", video._id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <p>No videos uploaded yet.</p>
            )}
          </div>
        )}

        {activeTab === "stories" && (
          <div className="yt-stories-grid">
            {userContent.stories && userContent.stories.length > 0 ? (
              userContent.stories.map((story) => (
                <div key={story._id} className="yt-story-card enhanced-profile-story-card">
                  <div className="story-image-wrapper">
                    <img src={getMediaUrl(story.mediaUrl)} alt={story.title} />
                    {story.isPremium && (
                      <span className="story-premium-badge">🔒 Premium</span>
                    )}
                    {story.visibility === "private" && (
                      <span className="story-visibility-badge">🔒 Private</span>
                    )}
                  </div>
                  <div className="story-info">
                    <h3 title={story.title}>{story.title.length > 40 ? story.title.slice(0, 40) + "..." : story.title}</h3>
                    <div className="story-meta">
                      <span className="meta-item">👁️ {(story.views || 0).toLocaleString()} views</span>
                      <span className="meta-item">📅 {formatDate(story.createdAt)}</span>
                    </div>
                    {story.content && (
                      <p className="story-description">{story.content.slice(0, 60)}...</p>
                    )}
                  </div>
                  <div className="yt-story-actions">
                    <button className="action-btn edit-btn" onClick={() => openEditModal("story", story)}>✏️ Edit</button>
                    <button className="action-btn delete-btn" onClick={() => openDeleteModal("story", story._id)}>🗑️ Delete</button>
                  </div>
                </div>
              ))
            ) : (
              <p>No stories uploaded yet.</p>
            )}
          </div>
        )}

        {activeTab === "about" && (
          <div className="yt-about-section">
            <h3>About</h3>
            <p>{formData.about || "No bio yet."}</p>
            <p>Joined: {formData.joinedDate}</p>
            <p>Subscribers: {formData.subscribersCount}</p>
          </div>
        )}
      </div>

      {/* ================= EDIT PROFILE MODAL ================= */}
      {isModalOpen && (
        <div
          className="yt-modal-backdrop"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="yt-modal small-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <h3>Edit Profile</h3>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Name</label>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Bio</label>
                <textarea
                  rows="3"
                  name="about"
                  value={formData.about}
                  onChange={handleChange}
                />
              </div>

              {/* ✅ Changed to Image Upload */}
              <div className="form-group">
                <label>Upload Profile Image</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                />
              </div>

              <div className="form-group">
                <label>Upload Cover Image</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleCoverImageChange}
                />
              </div>

              <div className="form-group">
                <label>New Password</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Leave empty if unchanged"
                />
              </div>

              <div className="modal-actions">
                <button type="submit">Save Changes</button>
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setIsModalOpen(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {showDeleteModal && (
        <div className="yt-modal-backdrop" onClick={() => setShowDeleteModal(false)}>
          <div className="yt-modal small-modal" onClick={(e) => e.stopPropagation()}>
            <h3>Confirm Delete</h3>
            <p>Are you sure you want to delete this {deleteItem.type}?</p>
            <div className="modal-actions">
              <button onClick={handleDelete}>Delete</button>
              <button className="cancel-btn" onClick={() => setShowDeleteModal(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {showEditModal && (
        <div className="yt-modal-backdrop" onClick={() => setShowEditModal(false)}>
          <div className="yt-modal small-modal" onClick={(e) => e.stopPropagation()}>
            <h3>Edit {editItem.type === "video" ? "Video" : "Story"}</h3>
            <form onSubmit={handleEditSubmit}>
              <div className="form-group">
                <label>Title</label>
                <input
                  type="text"
                  value={editItem.data.title || ""}
                  onChange={(e) => setEditItem({ ...editItem, data: { ...editItem.data, title: e.target.value } })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea
                  rows="3"
                  value={editItem.data.description || ""}
                  onChange={(e) => setEditItem({ ...editItem, data: { ...editItem.data, description: e.target.value } })}
                />
              </div>
              <div className="modal-actions">
                <button type="submit">Save</button>
                <button type="button" className="cancel-btn" onClick={() => setShowEditModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;


