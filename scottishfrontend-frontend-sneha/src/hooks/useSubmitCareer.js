import { useMutation } from "@tanstack/react-query";
import apiClient from "../services/apiClient";
import { API_ENDPOINTS } from "../constants/apiEndpoints";

const submitCareer = async (formData) => {
  const { data } = await apiClient.post(API_ENDPOINTS.SUBMIT_CAREER, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return data;
};

export const useSubmitCareer = () => {
  return useMutation({
    mutationFn: submitCareer,
  });
};