// src/redux/uploadSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const API_URL = import.meta.env.VITE_API_URL;

// Fetch uploads
export const fetchUploads = createAsyncThunk(
  "uploads/fetchUploads",
  async ({ token, type }, { rejectWithValue }) => {
    try {
      // Decide route based on admin type
      const url =
        type === "business"
          ? `${API_URL}/api/upload/one`
          : `${API_URL}/api/catupload/one`;

      const res = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message || "Failed to fetch uploads");
      return data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);


// Delete upload
export const deleteUpload = createAsyncThunk(
  "uploads/deleteUpload",
  async ({ id, token, type }, { rejectWithValue }) => {
    try {
      // Select URL based on admin type
      let url = "";
      if (type === "business") {
        url = `${API_URL}/api/upload/${id}`;
      } else if (type === "fashion") {
        url = `${API_URL}/api/catupload/${id}`;
      } else {
        throw new Error("Unknown admin type");
      }

      const res = await fetch(url, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) throw new Error("Failed to delete upload");
      return id;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);


const catalogSlice = createSlice({
  name: "catalog",
  initialState: {
    items: [],
    search: "",
    visible: 8,
    loading: false,
    error: null,
  },
  reducers: {
    setSearch: (state, action) => {
      state.search = action.payload;
    },
    loadMore: (state) => {
      state.visible += 8;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUploads.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUploads.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchUploads.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(deleteUpload.fulfilled, (state, action) => {
        state.items = state.items.filter((item) => item._id !== action.payload);
      });
  },
});

export const { setSearch, loadMore } = catalogSlice.actions;
export default catalogSlice.reducer;
