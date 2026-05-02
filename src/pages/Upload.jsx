// src/pages/Upload.jsx
import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  validateVideoFile,
  generateThumbnail,
  getVideoDuration,
  getVideoCategories,
  getVideoVisibility,
} from "../utils/videoUtils";
import { toast } from "react-toastify";
import { useUpload } from "../hooks/useUpload";
import { useStoryUpload } from "../hooks/useStoryUpload";
import "../styles/pages/upload.css";

const Upload = () => {
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const { progress, uploadVideo: uploadVideoHook } = useUpload();
  const { uploadStory: uploadStoryHook } = useStoryUpload();

  const [activeTab, setActiveTab] = useState("video");
  const [uploading, setUploading] = useState(false);
  const [thumbnailPreview, setThumbnailPreview] = useState(null);
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    tags: "",
    category: "Other",
    visibility: "public",
    file: null,
    duration: "0:00",
    storyText: "",
    isPremium: false,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (files) {
      const file = files[0];
      if (name === "file") {
        if (activeTab === "video") {
          const validation = validateVideoFile(file);
          if (!validation.valid) {
            toast.error(validation.error);
            return;
          }
          generateThumbnail(file).then((thumbnail) => {
            setThumbnailPreview(thumbnail);
          });
          // Extract video duration
          getVideoDuration(file)
            .then((duration) => {
              setFormData((prev) => ({ ...prev, duration }));
            })
            .catch((error) => {
              console.error("Failed to extract duration:", error);
              setFormData((prev) => ({ ...prev, duration: "0:00" }));
            });
        } else if (file.type.startsWith("image/")) {
          const reader = new FileReader();
          reader.onload = (e) => setThumbnailPreview(e.target.result);
          reader.readAsDataURL(file);
        }
        setFormData((prev) => ({ ...prev, [name]: file }));
      }
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return toast.error("Please login to upload content");
    if (!formData.file) return toast.error("Please select a file to upload");
    if (!formData.title.trim()) return toast.error("Please enter a title");

    setUploading(true);

    try {
      if (activeTab === "video") {
        const payload = new FormData();
        payload.append("title", formData.title);
        payload.append("description", formData.description);
        payload.append("tags", formData.tags);
        payload.append("category", formData.category);
        payload.append("visibility", formData.visibility);
        payload.append("isStory", false);
        payload.append("duration", formData.duration);
        payload.append("isPremium", formData.isPremium);
        payload.append("video", formData.file);

        const result = await uploadVideoHook(payload);
        toast.success("Video uploaded successfully!");
        navigate(`/watch/${result?.video?._id}`);
      } else if (activeTab === "story") {
        const storyPayload = new FormData();
        storyPayload.append("title", formData.title);
        storyPayload.append("content", formData.storyText || "");
        storyPayload.append("visibility", formData.visibility);
        storyPayload.append("isPremium", formData.isPremium);
        storyPayload.append("file", formData.file);

        const mediaType = formData.file.type.startsWith("image/")
          ? "image"
          : "video";
        storyPayload.append("mediaType", mediaType);

        const result = await uploadStoryHook(storyPayload);
        toast.success("Story uploaded successfully!");
        navigate(`/storyWatch/${result._id}`);
      }
    } catch (error) {
      console.error("Upload failed:", error);
      toast.error(
        error.response?.data?.message || "Upload failed. Please try again."
      );
    } finally {
      setUploading(false);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.currentTarget.classList.add("drag-over");
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.currentTarget.classList.remove("drag-over");
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.currentTarget.classList.remove("drag-over");

    const file = e.dataTransfer.files[0];
    if (file && activeTab === "video") {
      const validation = validateVideoFile(file);
      if (validation.valid) {
        setFormData((prev) => ({ ...prev, file }));
        generateThumbnail(file).then((thumbnail) => {
          setThumbnailPreview(thumbnail);
        });
        // Extract video duration
        getVideoDuration(file)
          .then((duration) => {
            setFormData((prev) => ({ ...prev, duration }));
          })
          .catch((error) => {
            console.error("Failed to extract duration:", error);
            setFormData((prev) => ({ ...prev, duration: "0:00" }));
          });
      } else {
        toast.error(validation.error);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      tags: "",
      category: "Other",
      visibility: "public",
      file: null,
      duration: "0:00",
      storyText: "",
      isPremium: false,
    });
    setThumbnailPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="upload-container">
      <div className="upload-box">
        <div className="tab-header">
          <button
            className={`tab-button ${activeTab === "video" ? "active" : ""}`}
            onClick={() => setActiveTab("video")}
            disabled={uploading}
          >
            Upload Video
          </button>
          <button
            className={`tab-button ${activeTab === "story" ? "active" : ""}`}
            onClick={() => setActiveTab("story")}
            disabled={uploading}
          >
            Upload Story
          </button>
        </div>

        <h2 className="upload-title">
          {activeTab === "video" ? "Upload Video" : "Upload Story"}
        </h2>
        <p className="upload-subtitle">
          Drag and drop {activeTab} files or click to select
        </p>

        {uploading && (
          <div className="upload-progress">
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <p>Uploading... {progress}%</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="upload-form">
          <div className="input-group">
            <label>Title *</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              disabled={uploading}
              placeholder="Add a title"
            />
          </div>

          {activeTab === "video" && (
            <div className="input-group">
              <label>Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                disabled={uploading}
                placeholder="Tell viewers about your video"
              />
            </div>
          )}

          {activeTab === "story" && (
            <div className="input-group">
              <label>Story Text</label>
              <textarea
                name="storyText"
                value={formData.storyText}
                onChange={handleChange}
                disabled={uploading}
                placeholder="Write your story content..."
              />
            </div>
          )}

          <div className="input-group">
            <label>Tags</label>
            <input
              type="text"
              name="tags"
              value={formData.tags}
              onChange={handleChange}
              disabled={uploading}
              placeholder="Comma-separated tags"
            />
          </div>

          <div className="input-group">
            <label>Category</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              disabled={uploading}
            >
              {getVideoCategories().map((cat) => (
                <option key={cat.value} value={cat.value}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>

          <div className="input-group">
            <label>Visibility</label>
            <select
              name="visibility"
              value={formData.visibility}
              onChange={handleChange}
              disabled={uploading}
            >
              {getVideoVisibility().map((vis) => (
                <option key={vis.value} value={vis.value}>
                  {vis.label}
                </option>
              ))}
            </select>
          </div>

          <div className="input-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                name="isPremium"
                checked={formData.isPremium}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    isPremium: e.target.checked,
                  }))
                }
                disabled={uploading}
              />
              <span>Mark as Premium Content</span>
            </label>
          </div>

          <div
            className="input-group file-drop-zone"
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <label>
              {activeTab === "video" ? "Video File *" : "Story File *"}
            </label>
            <input
              ref={fileInputRef}
              type="file"
              name="file"
              accept={activeTab === "video" ? "video/*" : "image/*,video/*"}
              onChange={handleChange}
              required
              disabled={uploading}
            />
            {formData.file && (
              <div className="file-info">
                <p>Selected: {formData.file.name}</p>
                <p>Size: {(formData.file.size / 1024 / 1024).toFixed(2)} MB</p>
              </div>
            )}
          </div>

          {activeTab === "video" && thumbnailPreview && (
            <div className="input-group">
              <label>Auto Thumbnail Preview</label>
              <div className="thumbnail-preview">
                <img src={thumbnailPreview} alt="Auto Thumbnail Preview" />
              </div>
            </div>
          )}

          <div className="upload-actions">
            <button
              type="button"
              className="reset-button"
              onClick={resetForm}
              disabled={uploading}
            >
              Reset
            </button>
            <button
              type="submit"
              className="upload-button"
              disabled={uploading || !formData.file || !formData.title.trim()}
            >
              {uploading
                ? "Uploading..."
                : `Upload ${activeTab === "video" ? "Video" : "Story"}`}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Upload;
