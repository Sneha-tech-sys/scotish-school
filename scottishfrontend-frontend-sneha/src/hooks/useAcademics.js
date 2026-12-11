import { useQuery } from "@tanstack/react-query";
import apiClient from "../services/apiClient";
import { API_ENDPOINTS } from "../constants/apiEndpoints";

export const useAcademicsPage = (slug) => {
  return useQuery({
    queryKey: ["academics", slug],
    queryFn: () => apiClient.get(API_ENDPOINTS.ACADEMICS(slug)),
    enabled: !!slug,
  });
};