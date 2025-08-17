import axios from "axios";

// Create Axios instance
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL, // use env variable
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor (example: add auth token)
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token"); // Example
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor (example: global error handling)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // handle unauthorized, e.g., redirect to login
      console.log("Unauthorized! Redirecting...");
    }
    return Promise.reject(error);
  }
);

export default api;
