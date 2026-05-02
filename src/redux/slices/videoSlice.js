import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  videos: [],
  selectedVideo: null,
  loading: false,
  error: null,
};

const videoSlice = createSlice({
  name: 'videos',
  initialState,
  reducers: {
    fetchVideosStart(state) {
      state.loading = true;
      state.error = null;
    },
    fetchVideosSuccess(state, action) {
      state.loading = false;
      state.videos = action.payload;
    },
    fetchVideosFailure(state, action) {
      state.loading = false;
      state.error = action.payload;
    },
    setSelectedVideo(state, action) {
      state.selectedVideo = action.payload;
    },
  },
});

export const {
  fetchVideosStart,
  fetchVideosSuccess,
  fetchVideosFailure,
  setSelectedVideo,
} = videoSlice.actions;

export default videoSlice.reducer;
