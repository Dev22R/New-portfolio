import axios from "axios";
import { siteConfig } from "../data/portfolio";

export const apiBaseUrl = siteConfig.apiUrl ? `${siteConfig.apiUrl}/api/v1` : "";

export const apiClient = axios.create({
  baseURL: apiBaseUrl,
  withCredentials: false,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json"
  }
});

/**
 * Extracts a user-friendly error message and code from an Axios error,
 * matching the backend's standard { success: false, error: { code, message } } shape.
 */
export function extractApiError(error, fallbackMessage = "Something went wrong. Please try again.") {
  const status = error?.response?.status;
  const apiError = error?.response?.data?.error;

  if (status === 429 || apiError?.code === "RATE_LIMIT_EXCEEDED") {
    return {
      code: "RATE_LIMIT_EXCEEDED",
      message: "Too many requests. Please try again later."
    };
  }

  if (apiError?.message) {
    return {
      code: apiError.code || "API_ERROR",
      message: apiError.message
    };
  }

  return {
    code: error?.code || "NETWORK_ERROR",
    message: fallbackMessage
  };
}
