// 📁 src/components/channel/ChannelContent.jsx
import React, { useState } from "react";
import { toast } from "react-toastify";
import { deleteVideo, updateVideo } from "../../services/videoService";
import { deleteStory, updateStory } from "../../services/storyService";

const ChannelContent = ({ content }) => {
    const [activeTab, setActiveTab] = useState("videos");
    const [editingItem, setEditingItem] = useState(null);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [deleteItem, setDeleteItem] = useState(null);

    const BASE_URL = import.meta.env.VITE_API_URL || "";

    const getMediaUrl = (url, fallback = "/default-thumbnail.jpg") => {
        if (!url) return fallback;
        if (url.startsWith("http")) return url;
        return `${BASE_URL}/${url.replace(/^\/?uploads/, "uploads")}`;
    };

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
        });
    };

    const formatViews = (views = 0) => {
        if (views >= 1000000) return (views / 1000000).toFixed(1) + "M";
        if (views >= 1000) return (views / 1000).toFixed(1) + "K";
        return views.toString();
    };

    const handleDelete = async () => {
        if (!deleteItem) return;

        try {
            if (deleteItem.type === "video") {
                await deleteVideo(deleteItem.id);
                toast.success("Video deleted successfully");
            } else {
                await deleteStory(deleteItem.id);
                toast.success("Story deleted successfully");
            }
            setShowDeleteModal(false);
            setDeleteItem(null);
            window.location.reload();
        } catch (error) {
            toast.error("Failed to delete content");
        }
    };

    const handleEdit = (item, type) => {
        setEditingItem({ ...item, type });
    };

    const handleCancelEdit = () => {
        setEditingItem(null);
    };

    const handleSaveEdit = async () => {
        if (!editingItem) return;

        try {
            if (editingItem.type === "video") {
                await updateVideo(editingItem._id, {
                    title: editingItem.title,
                    description: editingItem.description,
                    visibility: editingItem.visibility,
                });
                toast.success("Video updated successfully");
            } else {
                await updateStory(editingItem._id, {
                    title: editingItem.title,
                    content: editingItem.content,
                    visibility: editingItem.visibility,
                });
                toast.success("Story updated successfully");
            }
            setEditingItem(null);
            window.location.reload();
        } catch (error) {
            toast.error("Failed to update content");
        }
    };

    return (
        <div className="channel-content">
            <div className="content-tabs">
                <button
                    className={`content-tab ${activeTab === "videos" ? "active" : ""}`}
                    onClick={() => setActiveTab("videos")}
                >
                    Videos ({content.videos?.length || 0})
                </button>
                <button
                    className={`content-tab ${activeTab === "stories" ? "active" : ""}`}
                    onClick={() => setActiveTab("stories")}
                >
                    Stories ({content.stories?.length || 0})
                </button>
            </div>

            {activeTab === "videos" && (
                <div className="content-list">
                    {content.videos && content.videos.length > 0 ? (
                        <div className="content-grid">
                            {content.videos.map((video) => (
                                <div key={video._id} className="content-item-card">
                                    <div className="content-thumbnail">
                                        <img
                                            src={getMediaUrl(video.thumbnailUrl)}
                                            alt={video.title}
                                        />
                                        {video.duration && (
                                            <span className="duration-badge">{video.duration}</span>
                                        )}
                                    </div>
                                    <div className="content-details">
                                        <h3 title={video.title}>{video.title}</h3>
                                        <div className="content-meta">
                                            <span className="meta-item">
                                                👁️ {formatViews(video.views)} views
                                            </span>
                                            <span className="meta-item">
                                                💬 {video.likes?.length || 0} likes
                                            </span>
                                            <span className="meta-item">
                                                🔒 {video.visibility}
                                            </span>
                                        </div>
                                        <p className="upload-date">{formatDate(video.createdAt)}</p>
                                        <div className="content-actions">
                                            <button
                                                className="action-btn edit-btn"
                                                onClick={() => handleEdit(video, "video")}
                                            >
                                                ✏️ Edit
                                            </button>
                                            <button
                                                className="action-btn delete-btn"
                                                onClick={() => {
                                                    setDeleteItem({ id: video._id, type: "video" });
                                                    setShowDeleteModal(true);
                                                }}
                                            >
                                                🗑️ Delete
                                            </button>
                                            <a
                                                href={`/watch/${video._id}`}
                                                className="action-btn view-btn"
                                                target="_blank"
                                                rel="noreferrer"
                                            >
                                                👁️ View
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="empty-state">
                            <p>📹 No videos uploaded yet</p>
                            <a href="/upload" className="empty-action-btn">
                                Upload Your First Video
                            </a>
                        </div>
                    )}
                </div>
            )}

            {activeTab === "stories" && (
                <div className="content-list">
                    {content.stories && content.stories.length > 0 ? (
                        <div className="content-grid">
                            {content.stories.map((story) => (
                                <div key={story._id} className="content-item-card">
                                    <div className="content-thumbnail">
                                        <img src={getMediaUrl(story.mediaUrl)} alt={story.title} />
                                        <span className="media-type-badge">
                                            {story.mediaType === "image" ? "🖼️" : "📹"}
                                        </span>
                                    </div>
                                    <div className="content-details">
                                        <h3 title={story.title}>{story.title}</h3>
                                        <div className="content-meta">
                                            <span className="meta-item">
                                                💬 {story.likes?.length || 0} likes
                                            </span>
                                            <span className="meta-item">
                                                🔒 {story.visibility}
                                            </span>
                                            <span className="media-badge">{story.mediaType}</span>
                                        </div>
                                        <p className="upload-date">{formatDate(story.createdAt)}</p>
                                        <div className="content-actions">
                                            <button
                                                className="action-btn edit-btn"
                                                onClick={() => handleEdit(story, "story")}
                                            >
                                                ✏️ Edit
                                            </button>
                                            <button
                                                className="action-btn delete-btn"
                                                onClick={() => {
                                                    setDeleteItem({ id: story._id, type: "story" });
                                                    setShowDeleteModal(true);
                                                }}
                                            >
                                                🗑️ Delete
                                            </button>
                                            <a
                                                href={`/storyWatch/${story._id}`}
                                                className="action-btn view-btn"
                                                target="_blank"
                                                rel="noreferrer"
                                            >
                                                👁️ View
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="empty-state">
                            <p>📷 No stories uploaded yet</p>
                            <a href="/upload" className="empty-action-btn">
                                Upload Your First Story
                            </a>
                        </div>
                    )}
                </div>
            )}

            {/* Edit Modal */}
            {editingItem && (
                <div className="modal-overlay">
                    <div className="edit-modal">
                        <div className="modal-header">
                            <h2>Edit {editingItem.type === "video" ? "Video" : "Story"}</h2>
                            <button
                                className="close-btn"
                                onClick={handleCancelEdit}
                            >
                                ✕
                            </button>
                        </div>
                        <div className="modal-content">
                            <div className="form-group">
                                <label>Title</label>
                                <input
                                    type="text"
                                    value={editingItem.title || ""}
                                    onChange={(e) =>
                                        setEditingItem({ ...editingItem, title: e.target.value })
                                    }
                                    placeholder="Enter title"
                                />
                            </div>

                            {editingItem.type === "video" && (
                                <div className="form-group">
                                    <label>Description</label>
                                    <textarea
                                        value={editingItem.description || ""}
                                        onChange={(e) =>
                                            setEditingItem({
                                                ...editingItem,
                                                description: e.target.value,
                                            })
                                        }
                                        placeholder="Enter description"
                                        rows="4"
                                    />
                                </div>
                            )}

                            {editingItem.type === "story" && (
                                <div className="form-group">
                                    <label>Content</label>
                                    <textarea
                                        value={editingItem.content || ""}
                                        onChange={(e) =>
                                            setEditingItem({ ...editingItem, content: e.target.value })
                                        }
                                        placeholder="Enter content"
                                        rows="4"
                                    />
                                </div>
                            )}

                            <div className="form-group">
                                <label>Visibility</label>
                                <select
                                    value={editingItem.visibility || "public"}
                                    onChange={(e) =>
                                        setEditingItem({
                                            ...editingItem,
                                            visibility: e.target.value,
                                        })
                                    }
                                >
                                    <option value="public">Public</option>
                                    <option value="private">Private</option>
                                    {editingItem.type === "video" && (
                                        <option value="unlisted">Unlisted</option>
                                    )}
                                </select>
                            </div>
                        </div>
                        <div className="modal-footer">
                            <button
                                className="btn-cancel"
                                onClick={handleCancelEdit}
                            >
                                Cancel
                            </button>
                            <button
                                className="btn-save"
                                onClick={handleSaveEdit}
                            >
                                Save Changes
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Delete Confirmation Modal */}
            {showDeleteModal && (
                <div className="modal-overlay">
                    <div className="delete-modal">
                        <h2>Delete Content</h2>
                        <p>Are you sure you want to delete this {deleteItem?.type}?</p>
                        <p className="warning">This action cannot be undone.</p>
                        <div className="modal-footer">
                            <button
                                className="btn-cancel"
                                onClick={() => setShowDeleteModal(false)}
                            >
                                Cancel
                            </button>
                            <button className="btn-delete" onClick={handleDelete}>
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ChannelContent;
