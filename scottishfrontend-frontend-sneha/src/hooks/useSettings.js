import { useQuery } from "@tanstack/react-query";
import apiClient from "../services/apiClient";
import { API_ENDPOINTS } from "../constants/apiEndpoints";

export const useSettings = () => {
  return useQuery({
    queryKey: ["settings"],
    queryFn: async () => await apiClient.get(API_ENDPOINTS.SETTINGS),
    staleTime: 1000 * 60 * 10,
  });
};