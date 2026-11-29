import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/site";
import { getApiErrorMessage } from "@/lib/api/error";
import type { FedaPayListItem, FedaPayResource } from "@/data/fedapayPayments";
import { useFedaPayExplorerList } from "@/stores/useFedaPayExplorerStore";
import { AdminListSearch } from "@/components/site/AdminListSearch";
import { getAdminListPage, getAdminListString, useAdminListFilters } from "@/lib/filters/list";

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
  searchText: (row: T) => string;
};

export function FedaPayExplorerList<T extends FedaPayListItem>({
  resource,
  title,
  description,
  actions,
  columns,
  onSelect,
  searchText,
}: Props<T>) {
  const listFilters = useAdminListFilters(`fedapay-${resource}`);
  const page = getAdminListPage(listFilters.values, "page");
  const perPage = getAdminListPage(listFilters.values, "perPage", 12);
  const query = getAdminListString(listFilters.values, "query").trim().toLowerCase();
  const { items, meta, isLoading, isError, error } = useFedaPayExplorerList<T>(
    resource,
    page,
    perPage,
  );
  const filteredItems = query
    ? items.filter((item) => searchText(item).toLowerCase().includes(query))
    : items;

  return (
    <>
      <PageHeader title={title} description={description} actions={actions} />
      <div className="mb-4">
        <AdminListSearch
          value={getAdminListString(listFilters.values, "query")}
          placeholder={
            resource === "transactions"
              ? "Référence, description ou statut…"
              : "Nom, e-mail ou téléphone…"
          }
          onSearch={(value) => listFilters.update({ query: value || undefined })}
        />
        <p className="mt-1 text-xs text-muted-foreground">
          La recherche s'applique aux résultats de la page FedaPay affichée.
        </p>
      </div>

      {isError ? (
        <div className="rounded-2xl border bg-card p-12 text-center text-destructive">
          {getApiErrorMessage(error, "Impossible de charger les données FedaPay.")}
        </div>
      ) : (
        <>
          <div className="overflow-hidden rounded-xl border bg-card">
            {isLoading ? (
              <div className="p-12 text-center text-sm text-muted-foreground">Chargement...</div>
            ) : filteredItems.length === 0 ? (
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
                    {filteredItems.map((item) => (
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
                {query
                  ? `${filteredItems.length} résultat(s) sur cette page · Page ${meta.currentPage} / ${meta.lastPage}`
                  : `${meta.total} résultat(s) · Page ${meta.currentPage} / ${meta.lastPage}`}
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
