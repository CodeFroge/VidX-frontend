import { createSlice } from "@reduxjs/toolkit";

/*
  ✅ Safely load user from localStorage
  Prevents crash if:
  - user is null
  - user is "undefined"
  - user is corrupted JSON
*/
let storedUser = null;

try {
  const userFromStorage = localStorage.getItem("user");

  if (userFromStorage && userFromStorage !== "undefined") {
    storedUser = JSON.parse(userFromStorage);
  } else {
    storedUser = null;
  }
} catch (error) {
  storedUser = null;
}

const initialState = {
  user: storedUser,
  token: localStorage.getItem("token") || null,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginStart(state) {
      state.loading = true;
      state.error = null;
    },

    loginSuccess(state, action) {
      state.loading = false;

      const user = action.payload?.user || null;
      const token = action.payload?.token || null;

      state.user = user;
      state.token = token;

      // ✅ Persist safely to localStorage
      if (user) {
        localStorage.setItem("user", JSON.stringify(user));
      } else {
        localStorage.removeItem("user");
      }

      if (token) {
        localStorage.setItem("token", token);
      } else {
        localStorage.removeItem("token");
      }
    },

    loginFailure(state, action) {
      state.loading = false;
      state.error = action.payload;
    },

    logout(state) {
      state.user = null;
      state.token = null;

      // ✅ Clear from localStorage
      localStorage.removeItem("user");
      localStorage.removeItem("token");
    },
  },
});

export const { loginStart, loginSuccess, loginFailure, logout } =
  authSlice.actions;

export default authSlice.reducer;
