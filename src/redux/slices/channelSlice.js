// src/features/channel/channelSlice.js

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  createChannel,
  deleteChannel,
  updateChannel,
} from "../../services/channelService";
import { getUserChannel } from "../../services/userService";

const initialState = {
  channel: null,
  loading: false,
  success: false,
  error: null,
  message: "",
};

// Thunks
export const createChannelThunk = createAsyncThunk(
  "channel/create",
  async ({ formData, token }, thunkAPI) => {
    try {
      return await createChannel(formData, token);
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to create channel"
      );
    }
  }
);

export const getUserChannelThunk = createAsyncThunk(
  "channel/getUserChannel",
  async (_, thunkAPI) => {
    try {
      return await getUserChannel();
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to get channel"
      );
    }
  }
);

export const updateChannelThunk = createAsyncThunk(
  "channel/update",
  async ({ channelId, formData }, thunkAPI) => {
    try {
      return await updateChannel(channelId, formData);
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to update channel"
      );
    }
  }
);

export const deleteChannelThunk = createAsyncThunk(
  "channel/delete",
  async (channelId, thunkAPI) => {
    try {
      return await deleteChannel(channelId);
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to delete channel"
      );
    }
  }
);

// Slice
const channelSlice = createSlice({
  name: "channel",
  initialState,
  reducers: {
    resetChannelState: (state) => {
      state.loading = false;
      state.success = false;
      state.error = null;
      state.message = "";
    },
  },
  extraReducers: (builder) => {
    builder
      // CREATE
      .addCase(createChannelThunk.pending, (state) => {
        state.loading = true;
      })
      .addCase(createChannelThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.channel = action.payload;
        state.message = "Channel created successfully";
      })
      .addCase(createChannelThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = true;
        state.message = action.payload;
      })

      // GET USER CHANNEL
      .addCase(getUserChannelThunk.pending, (state) => {
        state.loading = true;
      })
      .addCase(getUserChannelThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.channel = action.payload;
      })
      .addCase(getUserChannelThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = true;
        state.message = action.payload;
      })

      // UPDATE
      .addCase(updateChannelThunk.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateChannelThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.channel = action.payload;
        state.message = "Channel updated successfully";
      })
      .addCase(updateChannelThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = true;
        state.message = action.payload;
      })

      // DELETE
      .addCase(deleteChannelThunk.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteChannelThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.channel = null;
        state.message = "Channel deleted successfully";
      })
      .addCase(deleteChannelThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = true;
        state.message = action.payload;
      });
  },
});

export const { resetChannelState } = channelSlice.actions;
export default channelSlice.reducer;
