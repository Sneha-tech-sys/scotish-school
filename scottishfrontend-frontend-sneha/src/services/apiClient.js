import axiosInstance from "../config/axios";

const sortDeepByOrder = (data) => {
  if (Array.isArray(data)) {
    // Check if array elements have an 'order' property and sort if they do
    if (data.length > 0 && typeof data[0] === "object" && data[0] !== null && "order" in data[0]) {
      data.sort((a, b) => {
        const orderA = parseInt(a.order) || 0;
        const orderB = parseInt(b.order) || 0;
        return orderA - orderB;
      });
    }
    // Recursively apply to elements
    data.forEach((item) => sortDeepByOrder(item));
  } else if (data !== null && typeof data === "object") {
    // Recursively apply to object values
    Object.values(data).forEach((val) => sortDeepByOrder(val));
  }
  return data;
};

const apiClient = {
  get: async (url, config = {}) => {
    const response = await axiosInstance.get(url, config);
    return sortDeepByOrder(response.data);
  },
  post: async (url, data, config = {}) => {
    const response = await axiosInstance.post(url, data, config);
    return sortDeepByOrder(response.data);
  },
  put: async (url, data, config = {}) => {
    const response = await axiosInstance.put(url, data, config);
    return sortDeepByOrder(response.data);
  },
  patch: async (url, data, config = {}) => {
    const response = await axiosInstance.patch(url, data, config);
    return sortDeepByOrder(response.data);
  },
  delete: async (url, config = {}) => {
    const response = await axiosInstance.delete(url, config);
    return sortDeepByOrder(response.data);
  },
};

export default apiClient;