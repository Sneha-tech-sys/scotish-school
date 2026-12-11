import { useQuery } from "@tanstack/react-query";
import apiClient from "../services/apiClient";
import { API_ENDPOINTS } from "../constants/apiEndpoints";

export const useAdmissionPage = (slug) => {
  return useQuery({
    queryKey: ["admission", slug],
    queryFn: async () => {
      try {
        return await apiClient.get(API_ENDPOINTS.ADMISSION(slug));
      } catch (err) {
        if (err.response?.data?.success) {
          return err.response.data;
        }
        throw err;
      }
    },
    enabled: !!slug,
  });
};