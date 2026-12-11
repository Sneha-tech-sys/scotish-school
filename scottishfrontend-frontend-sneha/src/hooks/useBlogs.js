import { useQuery } from "@tanstack/react-query";
import apiClient from "../services/apiClient";
import { API_ENDPOINTS } from "../constants/apiEndpoints";

export const useBlogs = () => {
  return useQuery({
    queryKey: ["blogs"],
    queryFn: async () => {
      const response = await apiClient.get(API_ENDPOINTS.BLOGS);

      console.log("API Response:", response);

      return response.data.blogs;
    },
  });
};
