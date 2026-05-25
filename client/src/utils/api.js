/**
 * Axios API Instance
 * Pre-configured with base URL and automatic JWT token injection
 */

import axios from "axios";

const api = axios.create({
  baseURL: "/api", // Vite proxy forwards this to http://localhost:5000/api
  headers: {
    "Content-Type": "application/json",
  },
});

// Automatically attach JWT token to every request if it exists
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle 401 responses globally (token expired)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default api;
