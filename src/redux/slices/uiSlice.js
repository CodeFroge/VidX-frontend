import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  loading: false,
  showLoginModal: false,
  showUploadModal: false,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setLoading(state, action) {
      state.loading = action.payload;
    },
    toggleLoginModal(state) {
      state.showLoginModal = !state.showLoginModal;
    },
    toggleUploadModal(state) {
      state.showUploadModal = !state.showUploadModal;
    },
  },
});

export const {
  setLoading,
  toggleLoginModal,
  toggleUploadModal,
} = uiSlice.actions;

export default uiSlice.reducer;
    