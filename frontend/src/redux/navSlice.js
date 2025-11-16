// src/redux/navSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isAdmin: window.location.pathname.startsWith("/admin"),
};

const navSlice = createSlice({
  name: "nav",
  initialState,
  reducers: {
    setIsAdmin: (state, action) => {
      state.isAdmin = action.payload;
    },
  },
});

export const { setIsAdmin } = navSlice.actions;
export default navSlice.reducer;
