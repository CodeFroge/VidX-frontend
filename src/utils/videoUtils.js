// Truncate long text
export const truncateText = (text, maxLength = 100) => {
  if (!text) return "";
  return text.length > maxLength ? `${text.slice(0, maxLength)}...` : text;
};

// Format view count to readable format (e.g., 1000 -> 1K, 1000000 -> 1M)
export const formatViews = (views) => {
  if (!views || views === 0) return "0 views";

  if (views >= 1000000) {
    return `${(views / 1000000).toFixed(1)}M views`;
  } else if (views >= 1000) {
    return `${(views / 1000).toFixed(1)}K views`;
  } else {
    return `${views} views`;
  }
};

// Format duration from seconds to MM:SS format
export const formatDuration = (seconds) => {
  if (!seconds) return "0:00";

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
};

// Format file size
export const formatFileSize = (bytes) => {
  if (!bytes) return "0 B";

  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(1024));

  return `${(bytes / Math.pow(1024, i)).toFixed(2)} ${sizes[i]}`;
};

// Get video quality options (mock function for now)
export const getVideoQualities = () => {
  return [
    { label: "Auto", value: "auto" },
    { label: "1080p", value: "1080" },
    { label: "720p", value: "720" },
    { label: "480p", value: "480" },
    { label: "360p", value: "360" },
    { label: "240p", value: "240" },
    { label: "144p", value: "144" },
  ];
};

// Validate video file
export const validateVideoFile = (file) => {
  const allowedTypes = [
    "video/mp4",
    "video/webm",
    "video/ogg",
    "video/avi",
    "video/mov",
  ];
  const maxSize = 200 * 1024 * 1024; // 200MB

  if (!allowedTypes.includes(file.type)) {
    return {
      valid: false,
      error: "Invalid file type. Please upload a video file.",
    };
  }

  if (file.size > maxSize) {
    return {
      valid: false,
      error: "File size too large. Maximum size is 200MB.",
    };
  }

  return { valid: true };
};

// Generate video thumbnail from file
export const generateThumbnail = (file) => {
  return new Promise((resolve) => {
    const video = document.createElement("video");
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    video.onloadedmetadata = () => {
      canvas.width = 320;
      canvas.height = 180;

      video.currentTime = 1; // Seek to 1 second
    };

    video.onseeked = () => {
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const thumbnail = canvas.toDataURL("image/jpeg", 0.8);
      resolve(thumbnail);
    };

    video.src = URL.createObjectURL(file);
  });
};

// Extract video duration from file
export const getVideoDuration = (file) => {
  return new Promise((resolve, reject) => {
    const video = document.createElement("video");

    video.onloadedmetadata = () => {
      const seconds = Math.floor(video.duration);
      const minutes = Math.floor(seconds / 60);
      const secs = seconds % 60;
      const duration = `${minutes}:${secs.toString().padStart(2, "0")}`;
      resolve(duration);
    };

    video.onerror = () => {
      reject(new Error("Failed to load video metadata"));
    };

    video.src = URL.createObjectURL(file);
  });
};

// Calculate upload progress
export const calculateUploadProgress = (loaded, total) => {
  return Math.round((loaded * 100) / total);
};

// Get video category options
export const getVideoCategories = () => {
  return [
    { value: "Music", label: "Music" },
    { value: "Gaming", label: "Gaming" },
    { value: "Education", label: "Education" },
    { value: "Sports", label: "Sports" },
    { value: "News", label: "News" },
    { value: "Entertainment", label: "Entertainment" },
    { value: "Technology", label: "Technology" },
    { value: "Story", label: "Story" },
    { value: "Other", label: "Other" },
  ];
};

// Get video visibility options
export const getVideoVisibility = () => {
  return [
    {
      value: "public",
      label: "Public",
      description: "Anyone can search for and view",
    },
    {
      value: "unlisted",
      label: "Unlisted",
      description: "Anyone with the link can view",
    },
    { value: "private", label: "Private", description: "Only you can view" },
  ];
};
