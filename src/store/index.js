import { configureStore } from "@reduxjs/toolkit";
import statusReducer from "./slices/statusSlice";
import contactReducer from "./slices/contactSlice";

export const store = configureStore({
  reducer: {
    status: statusReducer,
    contact: contactReducer
  }
});
