import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Plus, Pencil, Trash2, Eye } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { EmptyState } from "@/components/site/States";
import { useAdminListFilters } from "@/lib/filters/list";
import { AdminListSearch } from "@/components/site/AdminListSearch";
import type { AdminListFilterOption } from "@/lib/filters/types";

export interface Column<T> {
  key: keyof T | string;
  label: string;
  render?: (row: T) => ReactNode;
}

export function DataTable<T extends { id: string }>({
  data,
  columns,
  searchKeys,
  onCreate,
  onView,
  onEdit,
  onDelete,
  createLabel = "Nouveau",
  isLoading,
  showSearch = true,
  showFilters = true,
  filterOptions,
}: {
  data: T[];
  columns: Column<T>[];
  searchKeys: (keyof T)[];
  onCreate?: () => void;
  onView?: (row: T) => void;
  onEdit?: (row: T) => void;
  onDelete?: (row: T) => void;
  createLabel?: string;
  isLoading?: boolean;
  showSearch?: boolean;
  showFilters?: boolean;
  filterOptions?: Record<string, readonly AdminListFilterOption[]>;
}) {
  const listFilters = useAdminListFilters();
  const queryClient = useQueryClient();
  const listMeta = useMemo(() => {
    if (!listFilters.queryKey) return undefined;
    const listQueries = queryClient.getQueryCache().findAll({ queryKey: listFilters.queryKey });
    const latestQuery = listQueries
      .sort((left, right) => left.state.dataUpdatedAt - right.state.dataUpdatedAt)
      .at(-1);
    const data = latestQuery?.state.data as
      | {
        meta?: {
          current_page?: number;
          last_page?: number;
          total?: number;
          currentPage?: number;
          lastPage?: number;
        };
      }
      | undefined;
    return data?.meta;
  }, [listFilters.queryKey, queryClient]);
  const [localQuery, setLocalQuery] = useState("");
  const query = listFilters.supportsQuery ? String(listFilters.values.query ?? "") : localQuery;
  const canSearch = showSearch && (listFilters.supportsQuery || !listFilters.resourceKey);
  const [page, setPage] = useState(1);
  const perPage = 10;

  const filtered = useMemo(() => {
    if (!query || listFilters.supportsQuery) return data;
    const needle = query.toLowerCase();
    return data.filter((row) =>
      searchKeys.some((k) =>
        String(row[k] ?? "")
          .toLowerCase()
          .includes(needle),
      ),
    );
  }, [data, listFilters.supportsQuery, query, searchKeys]);

  const backendLastPage = listMeta?.last_page ?? listMeta?.lastPage;
  const backendCurrentPage = listMeta?.current_page ?? listMeta?.currentPage;
  const serverPagination = backendLastPage !== undefined && backendCurrentPage !== undefined;
  const pages = serverPagination
    ? Math.max(1, backendLastPage)
    : Math.max(1, Math.ceil(filtered.length / perPage));
  const currentPage = serverPagination ? backendCurrentPage : Math.min(page, pages);
  const paged = serverPagination
    ? filtered
    : filtered.slice((currentPage - 1) * perPage, currentPage * perPage);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        {canSearch && (
          <AdminListSearch
            value={query}
            placeholder={listFilters.queryPlaceholder}
            onSearch={(value) => {
              if (listFilters.supportsQuery) listFilters.update({ query: value || undefined });
              else setLocalQuery(value);
              setPage(1);
            }}
          />
        )}
        {onCreate && (
          <Button onClick={onCreate}>
            <Plus className="mr-1 h-4 w-4" /> {createLabel}
          </Button>
        )}
      </div>

      {showFilters && listFilters.fields.some((field) => field.name !== "query") && (
        <div className="mt-3 flex flex-wrap gap-2">
          {listFilters.fields
            .filter((field) => field.name !== "query")
            .map((field) => {
              const value = listFilters.values[field.name];
              if (field.type === "boolean") {
                return (
                  <Select
                    key={field.name}
                    value={value === undefined ? "all" : String(value)}
                    onValueChange={(next) => {
                      listFilters.update({ [field.name]: next === "all" ? undefined : next });
                      setPage(1);
                    }}
                  >
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder={field.label} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Tous · {field.label}</SelectItem>
                      <SelectItem value="true">Oui</SelectItem>
                      <SelectItem value="false">Non</SelectItem>
                    </SelectContent>
                  </Select>
                );
              }

              const options = field.options ?? filterOptions?.[field.name] ?? [];
              if (field.type === "select") {
                return (
                  <Select
                    key={field.name}
                    value={String(value ?? "__all")}
                    onValueChange={(next) => {
                      listFilters.update({
                        [field.name]: next === "__all" ? undefined : next,
                      });
                      setPage(1);
                    }}
                  >
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder={field.label} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="__all">
                        {field.allLabel ?? `Tous · ${field.label}`}
                      </SelectItem>
                      {options.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                );
              }

              return (
                <Input
                  key={field.name}
                  aria-label={field.label}
                  placeholder={field.placeholder ?? field.label}
                  type={field.type === "date" ? "date" : "text"}
                  value={String(value ?? "")}
                  onChange={(event) => {
                    listFilters.update({ [field.name]: event.target.value });
                    setPage(1);
                  }}
                  className="w-48"
                />
              );
            })}
        </div>
      )}

      <div className="mt-4 rounded-xl border bg-card overflow-hidden">
        {isLoading ? (
          <div className="p-12 text-center text-sm text-muted-foreground">Chargement...</div>
        ) : paged.length === 0 ? (
          <div className="p-8">
            <EmptyState
              title="Aucun résultat"
              description={query ? "Essayez une autre recherche." : "Créez votre premier élément."}
            />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  {columns.map((c) => (
                    <th key={String(c.key)} className="px-4 py-3 text-left font-semibold">
                      {c.label}
                    </th>
                  ))}
                  {(onView || onEdit || onDelete) && (
                    <th className="px-4 py-3 text-right font-semibold">Actions</th>
                  )}
                </tr>
              </thead>

              <tbody>
                {paged.map((row) => (
                  <tr
                    key={row.id}
                    className={"border-t hover:bg-muted/30 " + (onView ? "cursor-pointer" : "")}
                    onClick={onView ? () => onView(row) : undefined}
                  >
                    {columns.map((c) => (
                      <td key={String(c.key)} className="px-4 py-3 align-middle">
                        {c.render
                          ? c.render(row)
                          : String((row as Record<string, unknown>)[c.key as string] ?? "")}
                      </td>
                    ))}

                    {(onView || onEdit || onDelete) && (
                      <td
                        className="px-4 py-3 text-right whitespace-nowrap"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {onView && (
                          <button
                            onClick={() => onView(row)}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-md hover:bg-accent cursor-pointer"
                            aria-label="Voir"
                            title="Consulter"
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                        )}
                        {onEdit && (
                          <button
                            onClick={() => onEdit(row)}
                            className="ml-1 inline-flex h-8 w-8 items-center justify-center rounded-md hover:bg-accent cursor-pointer"
                            aria-label="Modifier"
                            title="Modifier"
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                        )}
                        {onDelete && (
                          <button
                            onClick={() => onDelete(row)}
                            className="ml-1 inline-flex h-8 w-8 items-center justify-center rounded-md text-destructive hover:bg-destructive/10 cursor-pointer"
                            aria-label="Supprimer"
                            title="Suppprimer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {pages > 1 && (
        <div className="mt-4 flex items-center justify-between text-sm">
          <div className="text-muted-foreground">
            {listMeta?.total ?? filtered.length} résultats · Page {currentPage} / {pages}
          </div>
          <div className="flex gap-1">
            <Button
              variant="outline"
              size="sm"
              disabled={currentPage === 1}
              onClick={() => {
                if (serverPagination) listFilters.update({ page: currentPage - 1 });
                else setPage((current) => current - 1);
              }}
            >
              Précédent
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={currentPage === pages}
              onClick={() => {
                if (serverPagination) listFilters.update({ page: currentPage + 1 });
                else setPage((current) => current + 1);
              }}
            >
              Suivant
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
