import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { apiBaseUrl, apiClient, extractApiError } from "../../api/client";
import { personalData } from "../../data/portfolio";

export const fetchPortfolioStatus = createAsyncThunk(
  "status/fetchPortfolioStatus",
  async (_, { rejectWithValue }) => {
    if (!apiBaseUrl) {
      return rejectWithValue("API URL is not configured");
    }

    try {
      const response = await apiClient.get("/status");
      return response.data;
    } catch (error) {
      const { message } = extractApiError(error, "Failed to fetch portfolio status");
      return rejectWithValue(message);
    }
  }
);

const initialState = {
  currentCompany: null,
  currentRole: null,
  openToWork: personalData.isAvailable,
  openToWorkText: personalData.status,
  updatedAt: null,
  loading: false,
  fetched: false,
  error: null
};

const statusSlice = createSlice({
  name: "status",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPortfolioStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPortfolioStatus.fulfilled, (state, action) => {
        const data = action.payload || {};
        state.loading = false;
        state.fetched = true;
        state.error = null;
        state.currentCompany = data.currentCompany ?? state.currentCompany;
        state.currentRole = data.currentRole ?? state.currentRole;
        if (typeof data.openToWork === "boolean") {
          state.openToWork = data.openToWork;
        }
        if (typeof data.openToWorkText === "string" && data.openToWorkText.trim()) {
          state.openToWorkText = data.openToWorkText;
        }
        state.updatedAt = data.updatedAt ?? null;
      })
      .addCase(fetchPortfolioStatus.rejected, (state, action) => {
        state.loading = false;
        state.fetched = true;
        state.error = action.payload || "Failed to fetch portfolio status";
      });
  }
});

export default statusSlice.reducer;
