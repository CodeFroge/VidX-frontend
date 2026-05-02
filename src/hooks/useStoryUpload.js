// 📁 src/hooks/useStoryUpload.js
import { useDispatch, useSelector } from "react-redux";
import { uploadStoryThunk } from "../redux/slices/storySlice";
import { useState } from "react";

export const useStoryUpload = () => {
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.story);
  const [progress, setProgress] = useState(0);

  const uploadStory = async (formData) => {
    return await dispatch(uploadStoryThunk(formData)).unwrap();
  };

  return {
    uploadStory,
    progress,
    loading,
    error,
  };
};
