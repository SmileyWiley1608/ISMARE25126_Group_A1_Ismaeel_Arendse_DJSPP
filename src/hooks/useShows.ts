import { useQuery } from "@tanstack/react-query";
import { fetchPreviews, fetchShow, fetchGenre } from "@/lib/api";

export function usePreviews() {
  return useQuery({
    queryKey: ["previews"],
    queryFn: fetchPreviews,
  });
}

export function useShow(id: string) {
  return useQuery({
    queryKey: ["show", id],
    queryFn: () => fetchShow(id),
    enabled: !!id,
  });
}

export function useGenre(id: number) {
  return useQuery({
    queryKey: ["genre", id],
    queryFn: () => fetchGenre(id),
    enabled: !!id,
  });
}
