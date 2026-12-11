import { useQuery } from "@tanstack/react-query";
import apiClient from "../services/apiClient";
import { API_ENDPOINTS } from "../constants/apiEndpoints";

export const useCampusPage = (slug) => {
  return useQuery({
    queryKey: ["campus-page", slug],
    queryFn: () => apiClient.get(API_ENDPOINTS.CAMPUS(slug)),
    enabled: !!slug,
  });
};