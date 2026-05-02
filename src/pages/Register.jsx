// src/pages/Register.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { GoogleLogin } from "@react-oauth/google";
import "../styles/pages/register.css";
import { authService } from "../services/authService";
import { loginSuccess } from "../redux/slices/authSlice";

const Register = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const hasGoogleClientId = Boolean(import.meta.env.VITE_GOOGLE_CLIENT_ID);

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (!formData.username || !formData.email || !formData.password) {
      setError("All fields are required");
      setLoading(false);
      return;
    }

    try {
      const response = await authService.register(formData);
      dispatch(loginSuccess(response));
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSuccess = async (googleResponse) => {
    try {
      setError("");
      const response = await authService.googleAuth(googleResponse.credential);
      dispatch(loginSuccess(response));
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Google login failed");
    }
  };

  return (
    <div className="register-wrapper">
      <div className="register-card">

        {/* Logo */}
        <Link to="/" className="signup-logo">
          <i className="bi bi-play-btn-fill"></i> Revelation
        </Link>

        <h2>Create Account</h2>
        <p className="subtitle">Start your journey with us</p>

        {error && <div className="error-box">{error}</div>}

        <form onSubmit={handleSubmit}>

          {/* Username */}
          <div className="input-box">
            <input
              type="text"
              name="username"
              required
              value={formData.username}
              onChange={handleChange}
              disabled={loading}
            />
            <label>Username</label>
          </div>

          {/* Email */}
          <div className="input-box">
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              disabled={loading}
            />
            <label>Email Address</label>
          </div>

          {/* Password */}
          <div className="input-box password-box">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              required
              value={formData.password}
              onChange={handleChange}
              disabled={loading}
            />
            <label>Password</label>

            <span
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
            >
              <i className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"}`}></i>
            </span>
          </div>

          <button type="submit" className="register-btn" disabled={loading}>
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        {/* Divider */}
        <div className="divider">
          <span>OR</span>
        </div>

        {/* Google */}
        <div className="google-wrapper">
          {hasGoogleClientId && (
            <GoogleLogin
              onSuccess={handleGoogleSuccess}
              onError={() => setError("Google login failed")}
            />
          )}
        </div>

        <p className="register-footer">
          Already have an account?
          <span onClick={() => navigate("/login")}> Sign in</span>
        </p>
      </div>
    </div>
  );
};

export default Register;
