import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/site";
import { getApiErrorMessage } from "@/lib/api/error";
import type { FedaPayListItem, FedaPayResource } from "@/data/fedapayPayments";
import { useFedaPayExplorerList } from "@/stores/useFedaPayExplorerStore";
import { getAdminListPage, useAdminListFilters } from "@/lib/admin/list-filters";

type Column<T> = {
  key: string;
  label: string;
  render: (row: T) => ReactNode;
};

type Props<T extends FedaPayListItem> = {
  resource: FedaPayResource;
  title: string;
  description: string;
  actions?: ReactNode;
  columns: Column<T>[];
  onSelect: (row: T) => void;
};

export function FedaPayExplorerList<T extends FedaPayListItem>({
  resource,
  title,
  description,
  actions,
  columns,
  onSelect,
}: Props<T>) {
  const listFilters = useAdminListFilters(`fedapay-${resource}`);
  const page = getAdminListPage(listFilters.values, "page");
  const perPage = getAdminListPage(listFilters.values, "perPage", 12);
  const { items, meta, isLoading, isError, error } = useFedaPayExplorerList<T>(
    resource,
    page,
    perPage,
  );

  return (
    <>
      <PageHeader title={title} description={description} actions={actions} />

      {isError ? (
        <div className="rounded-2xl border bg-card p-12 text-center text-destructive">
          {getApiErrorMessage(error, "Impossible de charger les données FedaPay.")}
        </div>
      ) : (
        <>
          <div className="overflow-hidden rounded-xl border bg-card">
            {isLoading ? (
              <div className="p-12 text-center text-sm text-muted-foreground">Chargement...</div>
            ) : items.length === 0 ? (
              <div className="p-12 text-center text-sm text-muted-foreground">Aucun résultat.</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-muted/50 text-xs uppercase tracking-wider text-muted-foreground">
                    <tr>
                      {columns.map((column) => (
                        <th key={column.key} className="px-4 py-3 text-left font-semibold">
                          {column.label}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {items.map((item) => (
                      <tr
                        key={String(item.id)}
                        className="cursor-pointer border-t hover:bg-muted/30"
                        onClick={() => onSelect(item)}
                      >
                        {columns.map((column) => (
                          <td key={column.key} className="px-4 py-3 align-middle">
                            {column.render(item)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {meta && (
            <div className="mt-4 flex items-center justify-between gap-3 text-sm">
              <span className="text-muted-foreground">
                {meta.total} résultat(s) · Page {meta.currentPage} / {meta.lastPage}
              </span>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page <= 1 || isLoading}
                  onClick={() => listFilters.update({ page: Math.max(1, page - 1) })}
                >
                  Précédent
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page >= meta.lastPage || isLoading}
                  onClick={() => listFilters.update({ page: page + 1 })}
                >
                  Suivant
                </Button>
              </div>
            </div>
          )}
        </>
      )}
    </>
  );
}
