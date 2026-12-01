import { useLocation, useNavigate, useSearch } from "@tanstack/react-router";
import { getAdminListFilterConfig } from "./config";
import type { AdminListFilterValue } from "./types";

export type {
  AdminListFilterField,
  AdminListFilterOption,
  AdminListFilterValue,
} from "./types";

function positiveInteger(value: unknown): number | undefined {
  const parsed = typeof value === "number" ? value : Number(value);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : undefined;
}

export function getAdminListString(
  search: Record<string, unknown>,
  key: string,
  fallback = "",
): string {
  return typeof search[key] === "string" ? search[key] : fallback;
}

export function getAdminListBoolean(search: Record<string, unknown>, key: string): boolean {
  return search[key] === true || search[key] === "true" || search[key] === "1";
}

export function getAdminListPage(
  search: Record<string, unknown>,
  key: string,
  fallback = 1,
): number {
  return positiveInteger(search[key]) ?? fallback;
}

export function useAdminListFilters(resourceKey?: string) {
  const { pathname } = useLocation();
  const search = useSearch({ strict: false }) as Record<string, unknown>;
  const navigate = useNavigate();
  const config = getAdminListFilterConfig(pathname);
  const matchesConfig = !!config && (!resourceKey || config.resourceKey === resourceKey);
  const fields = matchesConfig ? config.fields : [];
  const queryPlaceholder =
    fields.find((field) => field.name === "query")?.placeholder ?? "Rechercher...";

  const filterParams = Object.fromEntries(
    fields
      .map(({ name }) => [name, search[name]] as const)
      .filter(
        (entry): entry is readonly [string, string | number | boolean] =>
          (typeof entry[1] === "string" && entry[1] !== "") ||
          typeof entry[1] === "number" ||
          typeof entry[1] === "boolean",
      ),
  );
  const page = positiveInteger(search.page) ?? 1;
  const pageSizeParam = config?.pageSizeParam ?? "perPage";
  const perPage = positiveInteger(search[pageSizeParam]) ?? config?.defaultPerPage ?? 10;
  const supportsPagination = matchesConfig && config?.supportsPagination !== false;
  const params = {
    ...filterParams,
    ...(supportsPagination ? { page, [pageSizeParam]: perPage } : {}),
  };

  const update = (changes: Record<string, AdminListFilterValue>) => {
    navigate({
      search: ((previous: Record<string, unknown>) => {
        const next: Record<string, unknown> = {
          ...previous,
          ...changes,
          page: changes.page ?? 1,
          ...(supportsPagination
            ? {
              [pageSizeParam]:
                changes[pageSizeParam] ?? search[pageSizeParam] ?? config?.defaultPerPage ?? 10,
            }
            : {}),
        };
        for (const [key, value] of Object.entries(changes)) {
          if (value === undefined || value === "") delete next[key];
        }
        return next;
      }) as never,
      replace: true,
    });
  };

  return {
    fields,
    params,
    resourceKey: matchesConfig ? config.resourceKey : undefined,
    queryKey: matchesConfig ? (config.queryKey ?? [config.resourceKey, "admin-list"]) : undefined,
    values: search,
    update,
    supportsQuery: fields.some((field) => field.name === "query"),
    queryPlaceholder,
  };
}
