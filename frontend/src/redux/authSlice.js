// src/redux/authSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: JSON.parse(localStorage.getItem("user")) || null,
  admin: JSON.parse(localStorage.getItem("admin")) || null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginUser: (state, action) => {
      state.user = action.payload;
      localStorage.setItem("user", JSON.stringify(action.payload));
    },
    logoutUser: (state) => {
      state.user = null;
      localStorage.removeItem("user");
    },
    setAdmin: (state, action) => {
      state.admin = action.payload;
      localStorage.setItem("admin", JSON.stringify(action.payload));
    },
    logoutAdmin: (state) => {
      state.admin = null;
      localStorage.removeItem("admin");
    },
  },
});

export const { loginUser, logoutUser, setAdmin, logoutAdmin } =
  authSlice.actions;
export default authSlice.reducer;
