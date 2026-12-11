import { useQuery } from "@tanstack/react-query";
import { API_ENDPOINTS } from "../constants/apiEndpoints";
import apiClient from "../services/apiClient";

export const useSchoolLife = (slug) => {
  return useQuery({
    queryKey: ["school-life", slug],
    queryFn: () => apiClient.get(API_ENDPOINTS.SCHOOL_LIFE(slug)),
    enabled: !!slug,
  });
};