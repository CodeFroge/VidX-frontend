import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import Spinner from "../../components/ui/Spinner";
import {
  getAdminUsers,
  getAdminVideos,
  getPlatformStats,
} from "../../services/adminService";
import { formatDate } from "../../utils/formatDate";
import "../../styles/pages/admin.css";

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        setError("");

        const [statsData, usersData, videosData] = await Promise.all([
          getPlatformStats(),
          getAdminUsers(),
          getAdminVideos(),
        ]);

        setStats(statsData || {});
        setUsers(Array.isArray(usersData) ? usersData : []);
        setVideos(Array.isArray(videosData) ? videosData : []);
      } catch (err) {
        setError(
          err?.response?.data?.message || "Failed to load admin dashboard data."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const roleBreakdown = useMemo(() => {
    return users.reduce(
      (acc, user) => {
        acc[user.role] = (acc[user.role] || 0) + 1;
        return acc;
      },
      { admin: 0, creator: 0, user: 0 }
    );
  }, [users]);

  const latestUsers = useMemo(() => users.slice(0, 6), [users]);
  const latestVideos = useMemo(() => videos.slice(0, 6), [videos]);

  if (loading) {
    return <Spinner message="Loading admin dashboard..." />;
  }

  return (
    <div className="admin-page">
      <div className="admin-page__header">
        <h1>Admin Dashboard</h1>
        <p>Live platform snapshot from your backend data.</p>
      </div>

      {error && <div className="admin-alert admin-alert--error">{error}</div>}

      <section className="admin-grid admin-grid--stats">
        <article className="admin-card">
          <h3>Total Users</h3>
          <p>{stats?.users ?? users.length}</p>
        </article>
        <article className="admin-card">
          <h3>Total Videos</h3>
          <p>{stats?.videos ?? videos.length}</p>
        </article>
        <article className="admin-card">
          <h3>Total Comments</h3>
          <p>{stats?.comments ?? 0}</p>
        </article>
      </section>

      <section className="admin-grid admin-grid--stats">
        <article className="admin-card">
          <h3>Admins</h3>
          <p>{roleBreakdown.admin}</p>
        </article>
        <article className="admin-card">
          <h3>Creators</h3>
          <p>{roleBreakdown.creator}</p>
        </article>
        <article className="admin-card">
          <h3>Users</h3>
          <p>{roleBreakdown.user}</p>
        </article>
      </section>

      <div className="admin-grid admin-grid--tables">
        <section className="admin-card">
          <div className="admin-card__titlebar">
            <h2>Newest Users</h2>
            <Link to="/admin/users">Manage all</Link>
          </div>
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Joined</th>
                </tr>
              </thead>
              <tbody>
                {latestUsers.map((user) => (
                  <tr key={user._id}>
                    <td>{user.username}</td>
                    <td>{user.email}</td>
                    <td>{user.role}</td>
                    <td>{formatDate(user.createdAt)}</td>
                  </tr>
                ))}
                {latestUsers.length === 0 && (
                  <tr>
                    <td colSpan="4" className="admin-table__empty">
                      No users found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <section className="admin-card">
          <div className="admin-card__titlebar">
            <h2>Recent Videos</h2>
            <Link to="/admin/reports">Moderate</Link>
          </div>
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Views</th>
                  <th>Uploaded</th>
                </tr>
              </thead>
              <tbody>
                {latestVideos.map((video) => (
                  <tr key={video._id}>
                    <td>{video.title}</td>
                    <td>{video.category || "Other"}</td>
                    <td>{video.views || 0}</td>
                    <td>{formatDate(video.createdAt)}</td>
                  </tr>
                ))}
                {latestVideos.length === 0 && (
                  <tr>
                    <td colSpan="4" className="admin-table__empty">
                      No videos found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Dashboard;
