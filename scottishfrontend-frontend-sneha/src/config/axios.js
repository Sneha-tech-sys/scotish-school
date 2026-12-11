import axios from "axios";

// Dynamically determine baseURL
const getBaseURL = () => {
  const envUrl = import.meta.env.VITE_API_BASE_URL || "/api/v1";

  // In local development mode, if envUrl is a full URL (e.g. https://... or http://...),
  // route via the local dev proxy path to avoid browser CORS blocking.
  if (import.meta.env.DEV && (envUrl.startsWith("http://") || envUrl.startsWith("https://"))) {
    try {
      const parsed = new URL(envUrl);
      const path = parsed.pathname.endsWith("/") ? parsed.pathname.slice(0, -1) : parsed.pathname;
      return path || "/api/v1";
    } catch {
      // Fall back if parsing fails
    }
  }

  // In production or relative mode, remove trailing slash
  return envUrl.endsWith("/") ? envUrl.slice(0, -1) : envUrl;
};

const axiosInstance = axios.create({
  baseURL: getBaseURL(),
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

axiosInstance.interceptors.request.use((config) => {
  if (config.url && typeof config.url === "string") {
    // Ensure leading slash on relative path endpoints
    if (!config.url.startsWith("http://") && !config.url.startsWith("https://")) {
      if (!config.url.startsWith("/")) {
        config.url = "/" + config.url;
      }
    }
  }
  return config;
});

export default axiosInstance;