// 📁 src/redux/slices/storySlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  createStory,
  fetchStories,
  fetchMyStories,
  fetchStoryById,
  deleteStory,
  fetchAllStoriesPaginated,
} from "../../services/storyService";

export const uploadStoryThunk = createAsyncThunk(
  "story/upload",
  async (formData, thunkAPI) => {
    try {
      console.log("🎯 uploadStoryThunk called");
      return await createStory(formData);
    } catch (err) {
      console.error("uploadStoryThunk error:", err);
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Upload failed"
      );
    }
  }
);

export const getPublicStories = createAsyncThunk(
  "story/getAll",
  async (_, thunkAPI) => {
    try {
      return await fetchAllStoriesPaginated();
    } catch (err) {
      console.error("❌ Error fetching public stories:", err);
      return thunkAPI.rejectWithValue(err.response?.data?.message);
    }
  }
);

export const getMyStories = createAsyncThunk(
  "story/my",
  async (_, thunkAPI) => {
    try {
      return await fetchMyStories();
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data?.message);
    }
  }
);

export const getStoryById = createAsyncThunk(
  "story/getOne",
  async (id, thunkAPI) => {
    try {
      return await fetchStoryById(id);
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data?.message);
    }
  }
);

export const deleteStoryById = createAsyncThunk(
  "story/delete",
  async (id, thunkAPI) => {
    try {
      return await deleteStory(id);
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data?.message);
    }
  }
);

const storySlice = createSlice({
  name: "story",
  initialState: {
    stories: [],
    myStories: [],
    storyDetails: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearStoryError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(uploadStoryThunk.pending, (state) => {
        state.loading = true;
      })
      .addCase(uploadStoryThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.myStories.unshift(action.payload);
      })
      .addCase(uploadStoryThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(getPublicStories.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getPublicStories.fulfilled, (state, action) => {
        state.loading = false;
        state.stories = action.payload.stories || action.payload || [];
      })
      .addCase(getPublicStories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to fetch stories";
        state.stories = [];
      })
      .addCase(getMyStories.pending, (state) => {
        state.loading = true;
      })
      .addCase(getMyStories.fulfilled, (state, action) => {
        state.loading = false;
        state.myStories = action.payload || [];
      })
      .addCase(getMyStories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(getStoryById.fulfilled, (state, action) => {
        state.storyDetails = action.payload;
      })
      .addCase(deleteStoryById.fulfilled, (state, action) => {
        state.myStories = state.myStories.filter(
          (s) => s._id !== action.meta.arg
        );
      });
  },
});

export const { clearStoryError } = storySlice.actions;
export default storySlice.reducer;
