"use client";

import axios from "axios";
import { toast } from "react-hot-toast";

// Base API URL from environment or fallback
const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000/api";

/**
 * Generic API request function
 * @param {string} endpoint - API endpoint (e.g., "/admins/loginAdmin")
 * @param {object} options - { method, data, headers, includeAuth, formData, successMessage }
 */
export async function apiRequest(
  endpoint,
  {
    method = "POST",
    data = {},
    headers = {},
    includeAuth = false,
    formData = false,
    successMessage = null,
  } = {}
) {
  try {
    // Setup headers
    const finalHeaders = { ...headers };
    if (!formData) finalHeaders["Content-Type"] = "application/json";

    // Include auth token if required
    if (includeAuth && typeof window !== "undefined") {
      const token = localStorage.getItem("authToken");
      if (token) finalHeaders["Authorization"] = `Bearer ${token}`;
    }

    // Axios request config
    const config = {
      url: `${BASE_URL}${endpoint.startsWith("/") ? endpoint : "/" + endpoint}`,
      method,
      headers: finalHeaders,
      data, // ✅ pass JS object directly, do NOT stringify
      timeout: 10000,
    };

    // Make the request
    const response = await axios(config);

    // Show success toast if needed
    if (typeof window !== "undefined" && (successMessage || response.data?.message)) {
      toast.success(successMessage || response.data.message);
    }

    // Return the data directly
    return response.data;
  } catch (error) {
    // Log error in console
    console.error("API Request Error:", error);

    // Extract error message
    const errorMessage =
      error?.response?.data?.message || error?.message || "Something went wrong";

    // Show error toast on client
    if (typeof window !== "undefined") toast.error(errorMessage);

    // Throw to allow try/catch in calling function
    throw error;
  }
}
