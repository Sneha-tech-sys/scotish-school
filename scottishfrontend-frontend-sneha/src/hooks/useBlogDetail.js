import { useQuery } from "@tanstack/react-query";
import apiClient from "../services/apiClient";
import { API_ENDPOINTS } from "../constants/apiEndpoints";

export const useBlogDetail = (slug) => {
  return useQuery({
    queryKey: ["blog-detail", slug],

    queryFn: async () => {
      const response = await apiClient.get(
        API_ENDPOINTS.BLOG_DETAIL(slug)
      );

      return response.data;
    },

    enabled: !!slug,
  });
};