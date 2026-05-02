import React, { useEffect, useMemo, useState } from "react";

import Spinner from "../../components/ui/Spinner";
import {
  blockUser,
  getAdminUsers,
  promoteUserToAdmin,
} from "../../services/adminService";
import { formatDate } from "../../utils/formatDate";
import "../../styles/pages/admin.css";

const ROLE_OPTIONS = ["all", "admin", "creator", "user"];

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedRole, setSelectedRole] = useState("all");
  const [actionLoadingId, setActionLoadingId] = useState("");

  const fetchUsers = async (roleFilter = selectedRole) => {
    try {
      setLoading(true);
      setError("");

      const data = await getAdminUsers(roleFilter === "all" ? "" : roleFilter);
      setUsers(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to load users.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers("all");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const roleSummary = useMemo(() => {
    return users.reduce(
      (acc, user) => {
        acc[user.role] = (acc[user.role] || 0) + 1;
        return acc;
      },
      { admin: 0, creator: 0, user: 0 }
    );
  }, [users]);

  const handleRoleChange = async (event) => {
    const nextRole = event.target.value;
    setSelectedRole(nextRole);
    await fetchUsers(nextRole);
  };

  const handlePromote = async (userId) => {
    try {
      setActionLoadingId(userId);
      await promoteUserToAdmin(userId);
      await fetchUsers(selectedRole);
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to promote user.");
    } finally {
      setActionLoadingId("");
    }
  };

  const handleBlock = async (userId) => {
    try {
      setActionLoadingId(userId);
      await blockUser(userId);
      await fetchUsers(selectedRole);
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to block user.");
    } finally {
      setActionLoadingId("");
    }
  };

  if (loading) {
    return <Spinner message="Loading users..." />;
  }

  return (
    <div className="admin-page">
      <div className="admin-page__header">
        <h1>Manage Users</h1>
        <p>Promote users, inspect roles, and block accounts when needed.</p>
      </div>

      {error && <div className="admin-alert admin-alert--error">{error}</div>}

      <section className="admin-grid admin-grid--stats">
        <article className="admin-card">
          <h3>Admins</h3>
          <p>{roleSummary.admin}</p>
        </article>
        <article className="admin-card">
          <h3>Creators</h3>
          <p>{roleSummary.creator}</p>
        </article>
        <article className="admin-card">
          <h3>Users</h3>
          <p>{roleSummary.user}</p>
        </article>
      </section>

      <section className="admin-card">
        <div className="admin-card__titlebar">
          <h2>Users List</h2>
          <label className="admin-filter">
            Role:
            <select value={selectedRole} onChange={handleRoleChange}>
              {ROLE_OPTIONS.map((role) => (
                <option key={role} value={role}>
                  {role[0].toUpperCase() + role.slice(1)}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Joined</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user._id}>
                  <td>{user.username}</td>
                  <td>{user.email}</td>
                  <td>{user.role}</td>
                  <td>{formatDate(user.createdAt)}</td>
                  <td>
                    <div className="admin-actions">
                      {user.role !== "admin" && (
                        <button
                          type="button"
                          className="admin-btn"
                          onClick={() => handlePromote(user._id)}
                          disabled={actionLoadingId === user._id}
                        >
                          Promote
                        </button>
                      )}
                      <button
                        type="button"
                        className="admin-btn admin-btn--danger"
                        onClick={() => handleBlock(user._id)}
                        disabled={actionLoadingId === user._id}
                      >
                        Block
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {users.length === 0 && (
                <tr>
                  <td colSpan="5" className="admin-table__empty">
                    No users found for this role.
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

export default ManageUsers;
