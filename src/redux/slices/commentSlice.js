import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  comments: [],
  loading: false,
  error: null,
};

const commentSlice = createSlice({
  name: 'comments',
  initialState,
  reducers: {
    fetchCommentsStart(state) {
      state.loading = true;
      state.error = null;
    },
    fetchCommentsSuccess(state, action) {
      state.loading = false;
      state.comments = action.payload;
    },
    fetchCommentsFailure(state, action) {
      state.loading = false;
      state.error = action.payload;
    },
    addComment(state, action) {
      state.comments.unshift(action.payload);
    },
    removeComment(state, action) {
      state.comments = state.comments.filter(
        (comment) => comment._id !== action.payload
      );
    },
    updateCommentInList(state, action) {
      const updated = action.payload;
      state.comments = state.comments.map((comment) =>
        comment._id === updated._id ? { ...comment, ...updated } : comment
      );
    },
  },
});

export const {
  fetchCommentsStart,
  fetchCommentsSuccess,
  fetchCommentsFailure,
  addComment,
  removeComment,
  updateCommentInList,
} = commentSlice.actions;

export default commentSlice.reducer;
