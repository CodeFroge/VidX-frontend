import React, { useEffect, useState } from "react";

import Spinner from "../../components/ui/Spinner";
import { deleteAdminVideo, getAdminVideos } from "../../services/adminService";
import { formatDate } from "../../utils/formatDate";
import "../../styles/pages/admin.css";

const Reports = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionLoadingId, setActionLoadingId] = useState("");

  const fetchVideos = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await getAdminVideos();
      setVideos(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to load videos.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVideos();
  }, []);

  const handleDeleteVideo = async (videoId) => {
    try {
      setActionLoadingId(videoId);
      await deleteAdminVideo(videoId);
      setVideos((prev) => prev.filter((video) => video._id !== videoId));
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to delete video.");
    } finally {
      setActionLoadingId("");
    }
  };

  if (loading) {
    return <Spinner message="Loading reports..." />;
  }

  return (
    <div className="admin-page">
      <div className="admin-page__header">
        <h1>Reports & Moderation</h1>
        <p>Review uploaded videos and remove content when required.</p>
      </div>

      {error && <div className="admin-alert admin-alert--error">{error}</div>}

      <section className="admin-card">
        <div className="admin-card__titlebar">
          <h2>All Videos ({videos.length})</h2>
        </div>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Uploader</th>
                <th>Category</th>
                <th>Views</th>
                <th>Uploaded</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {videos.map((video) => (
                <tr key={video._id}>
                  <td>{video.title}</td>
                  <td>{video.uploader?.username || "Unknown"}</td>
                  <td>{video.category || "Other"}</td>
                  <td>{video.views || 0}</td>
                  <td>{formatDate(video.createdAt)}</td>
                  <td>
                    <button
                      type="button"
                      className="admin-btn admin-btn--danger"
                      onClick={() => handleDeleteVideo(video._id)}
                      disabled={actionLoadingId === video._id}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {videos.length === 0 && (
                <tr>
                  <td colSpan="6" className="admin-table__empty">
                    No videos available.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default Reports;
