import { useQuery } from "@tanstack/react-query";
import apiClient from "../services/apiClient";
import { API_ENDPOINTS } from "../constants/apiEndpoints";

export const useHome = () => {
  return useQuery({
    queryKey: ["home"],
    queryFn: () => apiClient.get(API_ENDPOINTS.HOME),
    staleTime: 1000 * 60 * 5,
    retry: 2,
    refetchOnWindowFocus: false,
  });
};