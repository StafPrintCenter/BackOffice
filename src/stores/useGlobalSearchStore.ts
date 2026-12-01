import { useQuery } from "@tanstack/react-query";
import { adminFetch } from "@/lib/api/resolve-url";
import { parseApiError } from "@/lib/api/error";
import type { APIAdminGlobalSearchResult } from "@/data/globalSearch";

export async function fetchAdminGlobalSearch(query: string): Promise<APIAdminGlobalSearchResult[]> {
  const params = new URLSearchParams({ query });
  const response = await adminFetch(`/api/admin/search?${params.toString()}`);
  if (!response.ok) {
    throw await parseApiError(response, "Impossible d'effectuer la recherche globale.");
  }
  const payload: { data: APIAdminGlobalSearchResult[] } = await response.json();
  return payload.data;
}

export function useAdminGlobalSearch(term: string, enabled = true) {
  const normalizedTerm = term.trim();
  const query = useQuery({
    queryKey: ["admin-global-search", normalizedTerm],
    queryFn: () => fetchAdminGlobalSearch(normalizedTerm),
    enabled: enabled && normalizedTerm.length >= 2,
    staleTime: 30_000,
  });

  return {
    items: query.data ?? [],
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,
  };
}
