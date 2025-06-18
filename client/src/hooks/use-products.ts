import { useQuery } from "@tanstack/react-query";
import type { Product } from "@shared/schema";

export function useProducts(category?: string) {
  return useQuery<Product[]>({
    queryKey: ["/api/products", category],
    queryFn: async () => {
      const url = category ? `/api/products?category=${category}` : "/api/products";
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error("Failed to fetch products");
      }
      return response.json();
    },
  });
}

export function useProduct(id: number) {
  return useQuery<Product>({
    queryKey: ["/api/products", id],
    queryFn: async () => {
      const response = await fetch(`/api/products/${id}`);
      if (!response.ok) {
        throw new Error("Failed to fetch product");
      }
      return response.json();
    },
  });
}
