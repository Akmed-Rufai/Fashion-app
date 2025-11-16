import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const API_URL = import.meta.env.VITE_API_URL;

/* -----------------------------------------
   FETCH BUSINESS UPLOADS
------------------------------------------ */
export const fetchUploads = createAsyncThunk(
  "upload/fetchUploads",
  async (token, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/api/upload`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Fetch failed");
      return data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

/* -----------------------------------------
   UPDATE BUSINESS UPLOAD
------------------------------------------ */
export const updateUpload = createAsyncThunk(
  "upload/updateUpload",
  async ({ id, upload, token }, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/api/upload/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(upload),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Update failed");
      return data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

/* -----------------------------------------
   UPDATE FASHION CATALOG UPLOAD (NEW)
------------------------------------------ */
export const updateFashionUpload = createAsyncThunk(
  "upload/updateFashionUpload",
  async ({ id, upload, measurements, token }, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/api/catupdate/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ ...upload, measurements }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Update failed");
      return data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

/* -----------------------------------------
   DELETE BUSINESS UPLOAD
------------------------------------------ */
export const deleteUpload = createAsyncThunk(
  "upload/deleteUpload",
  async ({ id, token }, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/api/upload/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Delete failed");
      return id;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

/* -----------------------------------------
   SLICE
------------------------------------------ */
const uploadSlice = createSlice({
  name: "upload",
  initialState: {
    items: [],
    currentUpload: null,
    search: "",
    visible: 6,
    isLoading: false,
    error: null,
  },

  reducers: {
    setSearch: (state, action) => {
      state.search = action.payload;
    },
    loadMore: (state) => {
      state.visible += 6;
    },
    setCurrentUpload: (state, action) => {
      state.currentUpload = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder
      /* ---- FETCH ---- */
      .addCase(fetchUploads.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchUploads.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload;
        state.error = null;
      })
      .addCase(fetchUploads.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      /* ---- UPDATE BUSINESS ---- */
      .addCase(updateUpload.fulfilled, (state, action) => {
        state.currentUpload = action.payload;
        const index = state.items.findIndex(
          (item) => item._id === action.payload._id
        );
        if (index !== -1) state.items[index] = action.payload;
      })

      /* ---- UPDATE FASHION ---- */
      .addCase(updateFashionUpload.fulfilled, (state, action) => {
        state.currentUpload = action.payload;
        const index = state.items.findIndex(
          (item) => item._id === action.payload._id
        );
        if (index !== -1) state.items[index] = action.payload;
      })

      /* ---- DELETE ---- */
      .addCase(deleteUpload.fulfilled, (state, action) => {
        state.items = state.items.filter((item) => item._id !== action.payload);
      });
  },
});

export const { setSearch, loadMore, setCurrentUpload } = uploadSlice.actions;
export default uploadSlice.reducer;
