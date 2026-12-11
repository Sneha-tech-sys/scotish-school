import { useQuery } from "@tanstack/react-query";
import apiClient from "../services/apiClient";
import { API_ENDPOINTS } from "../constants/apiEndpoints";

export const useAboutPage = (slug) => {
  return useQuery({
    queryKey: ["about-page", slug],
    queryFn: () => apiClient.get(API_ENDPOINTS.ABOUT(slug)),
    enabled: !!slug,
  });
};