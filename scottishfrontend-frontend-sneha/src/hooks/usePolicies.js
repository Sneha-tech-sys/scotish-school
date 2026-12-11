import { useQuery } from "@tanstack/react-query";
import apiClient from "../services/apiClient";
import { API_ENDPOINTS } from "../constants/apiEndpoints";

export const usePolicies = () => {
  return useQuery({
    queryKey: ["policies"],
    queryFn: async () => {
      try {
        return await apiClient.get(API_ENDPOINTS.POLICIES);
      } catch (err) {
        if (err.response?.data?.success) {
          return err.response.data;
        }
        throw err;
      }
    },
  });
};
