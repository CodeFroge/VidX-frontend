import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import videoReducer from "./slices/videoSlice";
import commentReducer from "./slices/commentSlice";
import channelReducer from "./slices/channelSlice";
import uiReducer from "./slices/uiSlice";
import notificationReducer from "./slices/notificationSlice";
import playlistReducer from "./slices/playlistSlice";
import storyReducer from "./slices/storySlice";
const store = configureStore({
  reducer: {
    auth: authReducer,
    videos: videoReducer,
    comments: commentReducer,
    channel: channelReducer,
    ui: uiReducer,
    notifications: notificationReducer,
    playlists: playlistReducer,
    story: storyReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST"],
      },
    }),
});

export default store;
