import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { apiBaseUrl, apiClient, extractApiError } from "../../api/client";

export const submitContactMessage = createAsyncThunk(
  "contact/submitContactMessage",
  async (formData, { rejectWithValue }) => {
    if (!apiBaseUrl) {
      return rejectWithValue({
        code: "API_NOT_CONFIGURED",
        message: "API URL is not configured"
      });
    }

    try {
      // Strictly send only the fields permitted by the backend schema
      const payload = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        subject: (formData.subject || "").trim(),
        message: formData.message.trim(),
        website: formData.website || ""
      };

      const response = await apiClient.post("/contact", payload);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        extractApiError(error, "Unable to send right now. Please email me directly.")
      );
    }
  }
);

const initialState = {
  status: "idle", // idle | submitting | success | error
  feedback: "",
  errorCode: null
};

const contactSlice = createSlice({
  name: "contact",
  initialState,
  reducers: {
    resetContactState: (state) => {
      state.status = "idle";
      state.feedback = "";
      state.errorCode = null;
    },
    setContactValidationError: (state, action) => {
      state.status = "error";
      state.feedback = action.payload;
      state.errorCode = "VALIDATION_ERROR";
    },
    setContactSuccess: (state, action) => {
      state.status = "success";
      state.feedback = action.payload;
      state.errorCode = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitContactMessage.pending, (state) => {
        state.status = "submitting";
        state.feedback = "";
        state.errorCode = null;
      })
      .addCase(submitContactMessage.fulfilled, (state, action) => {
        state.status = "success";
        state.feedback =
          action.payload?.message || "Message sent! I will get back to you shortly.";
        state.errorCode = null;
      })
      .addCase(submitContactMessage.rejected, (state, action) => {
        state.status = "error";
        state.feedback =
          action.payload?.message || "Unable to send right now. Please email me directly.";
        state.errorCode = action.payload?.code || "API_ERROR";
      });
  }
});

export const { resetContactState, setContactValidationError, setContactSuccess } =
  contactSlice.actions;

export default contactSlice.reducer;
