import { useQuery } from "@tanstack/react-query";
import apiClient from "@/api/client";

export const useProducts = () => {
  return useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      const response = await apiClient.get("/products");
      return response.data.data;
    },
  });
};

export const useProductById = (id: number) => {
  return useQuery({
    queryKey: ["products", id],
    queryFn: async () => {
      const response = await apiClient.get(`/products/${id}`);
      return response.data.data;
    },
    enabled: !!id,
  });
};

export const useProductSearch = (query: string) => {
  return useQuery({
    queryKey: ["products", "search", query],
    queryFn: async () => {
      const response = await apiClient.get("/products/search", {
        params: { query },
      });
      return response.data.data;
    },
    enabled: query.length > 0,
  });
};

export const useProductCollection = (collection: string) => {
  return useQuery({
    queryKey: ["products", "collection", collection],
    queryFn: async () => {
      const response = await apiClient.get(`/products/collection/${collection}`);
      return response.data.data;
    },
    enabled: !!collection,
  });
};

export type ModeType = 'essentials' | 'luxury' | 'layers' | 'workmode';

export interface ModeInfo {
  title: string;
  subtitle: string;
  accentText: string;
}

export interface ModeProductsResponse {
  data: any[];
  count: number;
  mode: ModeType;
  modeInfo: ModeInfo;
  filters: { mode: string; gender?: string };
}

export const useProductsByMode = (mode: ModeType, gender?: 'Men' | 'Women') => {
  return useQuery({
    queryKey: ["products", "mode", mode, gender],
    queryFn: async () => {
      const response = await apiClient.get<ModeProductsResponse>("/products/mode", {
        params: { mode, gender },
      });
      return response.data;
    },
    enabled: !!mode,
  });
};

