import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  myPlaylists: [],
  currentPlaylist: null,
  publicPlaylists: [],
  loading: false,
  error: null,
  pagination: {},
};

const playlistSlice = createSlice({
  name: 'playlists',
  initialState,
  reducers: {
    fetchPlaylistsStart(state) {
      state.loading = true;
      state.error = null;
    },
    fetchMyPlaylistsSuccess(state, action) {
      state.loading = false;
      state.myPlaylists = action.payload.playlists;
      state.pagination = action.payload.pagination;
    },
    fetchPublicPlaylistsSuccess(state, action) {
      state.loading = false;
      state.publicPlaylists = action.payload.playlists;
      state.pagination = action.payload.pagination;
    },
    fetchPlaylistByIdSuccess(state, action) {
      state.loading = false;
      state.currentPlaylist = action.payload;
    },
    fetchPlaylistsFailure(state, action) {
      state.loading = false;
      state.error = action.payload;
    },
    createPlaylistSuccess(state, action) {
      state.myPlaylists.unshift(action.payload);
    },
    updatePlaylistSuccess(state, action) {
      const index = state.myPlaylists.findIndex(p => p._id === action.payload._id);
      if (index !== -1) {
        state.myPlaylists[index] = action.payload;
      }
      if (state.currentPlaylist && state.currentPlaylist._id === action.payload._id) {
        state.currentPlaylist = action.payload;
      }
    },
    deletePlaylistSuccess(state, action) {
      const playlistId = action.payload;
      state.myPlaylists = state.myPlaylists.filter(p => p._id !== playlistId);
      if (state.currentPlaylist && state.currentPlaylist._id === playlistId) {
        state.currentPlaylist = null;
      }
    },
    addVideoToPlaylistSuccess(state, action) {
      if (state.currentPlaylist && state.currentPlaylist._id === action.payload._id) {
        state.currentPlaylist = action.payload;
      }
    },
    removeVideoFromPlaylistSuccess(state, action) {
      if (state.currentPlaylist && state.currentPlaylist._id === action.payload._id) {
        state.currentPlaylist = action.payload;
      }
    },
    reorderPlaylistVideosSuccess(state, action) {
      if (state.currentPlaylist && state.currentPlaylist._id === action.payload._id) {
        state.currentPlaylist = action.payload;
      }
    },
    togglePlaylistLikeSuccess(state, action) {
      const { playlistId, likesCount, dislikesCount } = action.payload;
      if (state.currentPlaylist && state.currentPlaylist._id === playlistId) {
        state.currentPlaylist.likesCount = likesCount;
        state.currentPlaylist.dislikesCount = dislikesCount;
      }
    },
    clearCurrentPlaylist(state) {
      state.currentPlaylist = null;
    },
    clearPlaylists(state) {
      state.myPlaylists = [];
      state.publicPlaylists = [];
      state.currentPlaylist = null;
      state.pagination = {};
    },
  },
});

export const {
  fetchPlaylistsStart,
  fetchMyPlaylistsSuccess,
  fetchPublicPlaylistsSuccess,
  fetchPlaylistByIdSuccess,
  fetchPlaylistsFailure,
  createPlaylistSuccess,
  updatePlaylistSuccess,
  deletePlaylistSuccess,
  addVideoToPlaylistSuccess,
  removeVideoFromPlaylistSuccess,
  reorderPlaylistVideosSuccess,
  togglePlaylistLikeSuccess,
  clearCurrentPlaylist,
  clearPlaylists,
} = playlistSlice.actions;

export default playlistSlice.reducer; 