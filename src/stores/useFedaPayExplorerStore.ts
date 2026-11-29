import { useQuery } from "@tanstack/react-query";
import { adminFetch } from "@/lib/api/resolve-url";
import { parseApiError } from "@/lib/api/error";
import type {
  FedaPayDetail,
  FedaPayListItem,
  FedaPayListResponse,
  FedaPayResource,
} from "@/data/fedapayPayments";

export function useFedaPayExplorerList<T extends FedaPayListItem>(
  resource: FedaPayResource,
  page: number,
  perPage: number,
) {
  const query = useQuery({
    queryKey: ["fedapay", resource, "list", page, perPage],
    staleTime: 15_000,
    queryFn: async () => {
      const params = new URLSearchParams({
        page: String(page),
        perPage: String(perPage),
      });
      const response = await adminFetch(`/api/admin/payments/${resource}?${params}`);
      if (!response.ok) {
        throw await parseApiError(response, "Impossible de charger les paiements FedaPay.");
      }
      return (await response.json()) as FedaPayListResponse<T>;
    },
  });

  return {
    items: query.data?.data ?? [],
    meta: query.data?.meta ?? null,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
  };
}

export function useFedaPayExplorerDetail(resource: FedaPayResource, id: string | undefined) {
  const query = useQuery({
    queryKey: ["fedapay", resource, "detail", id],
    enabled: !!id,
    queryFn: async () => {
      const response = await adminFetch(`/api/admin/payments/${resource}/${id}`);
      if (response.status === 404) return null;
      if (!response.ok) {
        throw await parseApiError(response, "Impossible de charger le détail FedaPay.");
      }
      const result = (await response.json()) as { data: FedaPayDetail };
      return result.data;
    },
  });

  return {
    detail: query.data ?? null,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
  };
}
