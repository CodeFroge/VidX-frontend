// src/components/channel/CreateChannelForm.jsx
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "../../styles/channel/createChannelForm.css"; // optional custom style
import { createChannelThunk } from "../../redux/slices/channelSlice";
import { loginSuccess } from "../../redux/slices/authSlice";
import { getMyProfile } from "../../services/userService";

const CreateChannelForm = ({ closeModal }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading } = useSelector((state) => state.channel);
  const { token } = useSelector((state) => state.auth);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    avatar: null,
    banner: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setFormData((prev) => ({ ...prev, [name]: files[0] }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.description) {
      return toast.error("Please fill in all required fields.");
    }

    const data = new FormData();
    data.append("name", formData.name);
    data.append("description", formData.description);
    if (formData.profileImage)
      data.append("profileImage", formData.profileImage);
    if (formData.banner) data.append("banner", formData.banner);

    try {
      const res = await dispatch(createChannelThunk({ formData: data, token }));
      // createChannel returns channel document on success
      if (res?.payload?._id) {
        toast.success("Channel created successfully!");
        // refresh user profile to pick up new role (creator)
        const updatedUser = await getMyProfile();
        dispatch(loginSuccess({ user: updatedUser, token }));
        navigate("/channel/my"); // redirect to user channel
      } else {
        // some failure occurred, payload may contain error message
        toast.error(res.payload || "Failed to create channel.");
      }
      closeModal();
    } catch (error) {
      console.log(error);
      toast.error("Failed to create channel.");
    }
  };

  return (
    <div className="container mt-5 mb-5">
      <div className="card shadow p-4 mx-auto" style={{ maxWidth: "600px" }}>
        <h3 className="mb-4 text-center">Create Your Channel</h3>
        <form onSubmit={handleSubmit} encType="multipart/form-data">
          <div className="mb-3">
            <label className="form-label">Channel Name *</label>
            <input
              type="text"
              className="form-control"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Sayan Studios"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Description *</label>
            <textarea
              className="form-control"
              name="description"
              rows="4"
              value={formData.description}
              onChange={handleChange}
              placeholder="Tell viewers about your channel"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Channel Avatar Image</label>
            <input
              type="file"
              className="form-control"
              name="avatar"
              accept="image/*"
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Channel Banner Image</label>
            <input
              type="file"
              className="form-control"
              name="banner"
              accept="image/*"
              onChange={handleChange}
            />
          </div>

          <button
            type="submit"
            className="btn btn-danger w-100"
            disabled={loading}
          >
            {loading ? "Creating..." : "Create Channel"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateChannelForm;
