import axios from "axios";

const axiosInstance = axios.create({
    baseURL: "https://strelema-task.onrender.com/",

});

// Attach Authorization header from localStorage token (if present)
axiosInstance.interceptors.request.use((config) => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  // Fallback token provided by user for demo; will be overridden after login if API returns a token
  const fallbackToken = "";
  const finalToken = token || fallbackToken;
  if (finalToken) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${finalToken}`;
  }
  return config;
});

export default axiosInstance;