import { useQuery } from "@tanstack/react-query";
import { API_ENDPOINTS } from "../constants/apiEndpoints";
import apiClient from "../services/apiClient";

export const useCta = () =>{
    return useQuery(
        {
            queryKey: ["ctaAdmission"],
            queryFn: function(){
              return  apiClient.get(API_ENDPOINTS.CTA)
            },
        
        }
    )
}