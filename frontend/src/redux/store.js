// src/redux/store.js
import { configureStore } from "@reduxjs/toolkit";
import appReducer from "./appSlice";
import adminReducer from "./adminSlice";
import authReducer from "./authSlice";
import navReducer from "./navSlice";
import clothingReducer from "./clothingSlice";
import uploadReducer from "./uploadSlice";
import catalogReducer from "./catalogSlice";

export const store = configureStore({
  reducer: {
    app: appReducer,
    admin: adminReducer,
    auth: authReducer,
    nav: navReducer,
    clothing: clothingReducer,
    upload: uploadReducer,
    catalog: catalogReducer,
  },
});
