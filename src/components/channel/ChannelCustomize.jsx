// 📁 src/components/channel/ChannelCustomize.jsx
import React, { useState } from "react";
import { toast } from "react-toastify";
import { updateChannel } from "../../services/channelService";
import { useSelector } from "react-redux";

const ChannelCustomize = ({ channel, onUpdate }) => {
    const { token } = useSelector((state) => state.auth);
    const BASE_URL = import.meta.env.VITE_API_URL || "";

    const [formData, setFormData] = useState({
        name: channel.name || "",
        description: channel.description || "",
    });

    const [profileImagePreview, setProfileImagePreview] = useState(
        channel.profileImage || null
    );
    const [bannerPreview, setBannerPreview] = useState(channel.banner || null);

    const [profileImageFile, setProfileImageFile] = useState(null);
    const [bannerFile, setBannerFile] = useState(null);

    const [loading, setLoading] = useState(false);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleProfileImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => setProfileImagePreview(event.target.result);
            reader.readAsDataURL(file);
            setProfileImageFile(file);
        }
    };

    const handleBannerChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => setBannerPreview(event.target.result);
            reader.readAsDataURL(file);
            setBannerFile(file);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.name.trim()) {
            toast.error("Channel name is required");
            return;
        }

        setLoading(true);

        try {
            const formDataToSend = new FormData();
            formDataToSend.append("name", formData.name);
            formDataToSend.append("description", formData.description);

            if (profileImageFile) {
                formDataToSend.append("profileImage", profileImageFile);
            }

            if (bannerFile) {
                formDataToSend.append("banner", bannerFile);
            }

            const updatedChannel = await updateChannel(
                channel._id,
                formDataToSend,
                token
            );
            onUpdate(updatedChannel);
            toast.success("Channel updated successfully!");
        } catch (error) {
            console.error("Update error:", error);
            toast.error(
                error.response?.data?.message || "Failed to update channel"
            );
        } finally {
            setLoading(false);
        }
    };

    const handleResetImages = () => {
        setProfileImageFile(null);
        setBannerFile(null);
        setProfileImagePreview(channel.profileImage);
        setBannerPreview(channel.banner);
    };

    return (
        <div className="channel-customize">
            <div className="customize-section">
                <h2>Customize Your Channel</h2>

                <form onSubmit={handleSubmit} className="customize-form">
                    {/* Channel Name */}
                    <div className="form-group">
                        <label>Channel Name</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            placeholder="Enter channel name"
                            maxLength="50"
                        />
                        <small className="char-count">
                            {formData.name.length}/50 characters
                        </small>
                    </div>

                    {/* Channel Description */}
                    <div className="form-group">
                        <label>Channel Description</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleInputChange}
                            placeholder="Tell viewers about your channel"
                            rows="5"
                            maxLength="500"
                        />
                        <small className="char-count">
                            {formData.description.length}/500 characters
                        </small>
                    </div>

                    {/* Profile Image */}
                    <div className="form-group">
                        <label>Channel Profile Picture</label>
                        <div className="image-upload-container">
                            <div className="image-preview">
                                {profileImagePreview && (
                                    <img src={profileImagePreview} alt="Profile Preview" />
                                )}
                                {!profileImagePreview && (
                                    <div className="placeholder">No image selected</div>
                                )}
                            </div>
                            <div className="upload-controls">
                                <label className="file-input-label">
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleProfileImageChange}
                                    />
                                    Choose Image
                                </label>
                                <small className="help-text">
                                    Recommended: 800x800px, up to 4MB
                                </small>
                            </div>
                        </div>
                    </div>

                    {/* Banner Image */}
                    <div className="form-group">
                        <label>Channel Banner</label>
                        <div className="image-upload-container">
                            <div className="image-preview wide">
                                {bannerPreview && (
                                    <img src={bannerPreview} alt="Banner Preview" />
                                )}
                                {!bannerPreview && (
                                    <div className="placeholder">No image selected</div>
                                )}
                            </div>
                            <div className="upload-controls">
                                <label className="file-input-label">
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleBannerChange}
                                    />
                                    Choose Banner
                                </label>
                                <small className="help-text">
                                    Recommended: 2560x1440px, up to 10MB
                                </small>
                            </div>
                        </div>
                    </div>

                    {/* Form Actions */}
                    <div className="form-actions">
                        <button
                            type="button"
                            className="btn-reset"
                            onClick={handleResetImages}
                        >
                            Reset Images
                        </button>
                        <button
                            type="submit"
                            className="btn-save"
                            disabled={loading}
                        >
                            {loading ? "Saving..." : "Save Changes"}
                        </button>
                    </div>
                </form>
            </div>

            {/* Additional Customization Options */}
            <div className="customize-section advanced">
                <h2>Advanced Settings</h2>
                <div className="settings-grid">
                    <div className="setting-card">
                        <div className="setting-icon">🔗</div>
                        <h3>Channel URL</h3>
                        <p className="setting-value">
                            @{channel.name.replace(/\s+/g, "").toLowerCase()}
                        </p>
                        <button className="setting-action-btn">Copy URL</button>
                    </div>

                    <div className="setting-card">
                        <div className="setting-icon">⚙️</div>
                        <h3>Privacy Settings</h3>
                        <p>Control who can see your channel</p>
                        <button className="setting-action-btn">Manage Privacy</button>
                    </div>

                    <div className="setting-card">
                        <div className="setting-icon">🔔</div>
                        <h3>Notifications</h3>
                        <p>Manage subscriber notifications</p>
                        <button className="setting-action-btn">Settings</button>
                    </div>

                    <div className="setting-card">
                        <div className="setting-icon">📋</div>
                        <h3>Verification</h3>
                        <p>Verify your channel</p>
                        <button className="setting-action-btn">Learn More</button>
                    </div>
                </div>
            </div>

            {/* Danger Zone */}
            <div className="customize-section danger">
                <h2>Danger Zone</h2>
                <div className="danger-actions">
                    <button className="btn-danger">🗑️ Delete Channel</button>
                    <p className="warning-text">
                        Deleting your channel is permanent and cannot be undone.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ChannelCustomize;
