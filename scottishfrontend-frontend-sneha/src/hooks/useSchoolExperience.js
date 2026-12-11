import { useQuery } from "@tanstack/react-query";
import apiClient from "../services/apiClient";
import { API_ENDPOINTS } from "../constants/apiEndpoints";

export const useSchoolExperience = (slug) => {
  return useQuery({
    queryKey: ["school-experience", slug || "main"],
    queryFn: async () => {
      if (slug) {
        const res = await apiClient.get(API_ENDPOINTS.SCHOOL_EXPERIENCE(slug));
        if (res && (res.data || res.campus)) return res;
      }
      return apiClient.get(API_ENDPOINTS.SCHOOL_EXPERIENCE());
    },
  });
};