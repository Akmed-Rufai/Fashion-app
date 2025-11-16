// src/redux/clothingSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const API_URL = import.meta.env.VITE_API_URL;

// Async thunk to fetch all clothing
export const fetchAllClothing = createAsyncThunk(
  "clothing/fetchAll",
  async (token, { rejectWithValue }) => {
    try {
      const endpoints = ["shirt", "skirt", "trouser", "suit", "native"];
      const responses = await Promise.all(
        endpoints.map((ep) =>
          fetch(`${API_URL}/api/${ep}`, {
            headers: { Authorization: `Bearer ${token}` },
          })
        )
      );

      const dataArray = await Promise.all(responses.map((r) => r.json()));
      return {
        shirt: dataArray[0],
        skirt: dataArray[1],
        trouser: dataArray[2],
        suit: dataArray[3],
        native: dataArray[4],
      };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const clothingSlice = createSlice({
  name: "clothing",
  initialState: {
    shirt: [],
    skirt: [],
    trouser: [],
    suit: [],
    native: [],
    isLoading: false,
    error: null,
  },
  reducers: {
    // Add actions
    addShirt: (state, action) => {
      state.shirt.push(action.payload);
    },
    addSkirt: (state, action) => {
      state.skirt.push(action.payload);
    },
    addTrouser: (state, action) => {
      state.trouser.push(action.payload);
    },
    addSuit: (state, action) => {
      state.suit.push(action.payload);
    },
    addNative: (state, action) => {
      state.native.push(action.payload);
    },

    // ✅ Delete actions
    deleteShirt: (state, action) => {
      state.shirt = state.shirt.filter((item) => item._id !== action.payload);
    },
    deleteSkirt: (state, action) => {
      state.skirt = state.skirt.filter((item) => item._id !== action.payload);
    },
    deleteTrouser: (state, action) => {
      state.trouser = state.trouser.filter((item) => item._id !== action.payload);
    },
    deleteSuit: (state, action) => {
      state.suit = state.suit.filter((item) => item._id !== action.payload);
    },
    deleteNative: (state, action) => {
      state.native = state.native.filter((item) => item._id !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllClothing.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchAllClothing.fulfilled, (state, action) => {
        state.isLoading = false;
        Object.assign(state, action.payload);
      })
      .addCase(fetchAllClothing.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

// ✅ export all add & delete actions
export const {
  addShirt,
  addSkirt,
  addTrouser,
  addSuit,
  addNative,
  deleteShirt,
  deleteSkirt,
  deleteTrouser,
  deleteSuit,
  deleteNative,
} = clothingSlice.actions;

export default clothingSlice.reducer;
