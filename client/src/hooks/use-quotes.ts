import { useMutation, useQuery } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import type { Quote, InsertQuote } from "@shared/schema";

export function useQuotes() {
  return useQuery<Quote[]>({
    queryKey: ["/api/quotes"],
  });
}

export function useCreateQuote() {
  return useMutation({
    mutationFn: async (quoteData: InsertQuote) => {
      const response = await fetch("/api/quotes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(quoteData),
      });
      
      if (!response.ok) {
        throw new Error("Failed to create quote");
      }
      
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/quotes"] });
    },
  });
}
