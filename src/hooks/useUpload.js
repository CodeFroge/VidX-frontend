// src/hooks/useUpload.js
import { useState } from "react";
import { useDispatch } from "react-redux";
import {
  fetchVideosStart,
  fetchVideosSuccess,
} from "../redux/slices/videoSlice";
import { uploadVideo as uploadVideoService } from "../services/uploadService";
import { getAllVideos } from "../services/videoService";

/**
 * Custom hook to handle video upload with progress and Redux update.
 */
export const useUpload = () => {
  const [progress, setProgress] = useState(0);
  const dispatch = useDispatch();

  const uploadVideo = async (formData) => {
    try {
      setProgress(0);

      // Call upload service with progress tracking
      const uploadedData = await uploadVideoService(formData, (evt) => {
        const percent = Math.round((evt.loaded * 100) / evt.total);
        setProgress(percent);
      });

      // Refresh video list in Redux store
      dispatch(fetchVideosStart());
      const videos = await getAllVideos();
      dispatch(fetchVideosSuccess(videos));

      return uploadedData;
    } catch (err) {
      setProgress(0);
      throw err;
    }
  };

  return { progress, uploadVideo };
};
