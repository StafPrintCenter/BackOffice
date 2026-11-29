export type AdminListFilterValue = string | number | boolean | undefined;

export interface AdminListFilterOption {
  value: string;
  label: string;
}

export interface AdminListFilterField {
  name: string;
  label: string;
  type?: "text" | "boolean" | "date" | "select";
  placeholder?: string;
  allLabel?: string;
  options?: readonly AdminListFilterOption[];
}

export interface AdminListFilterConfig {
  resourceKey: string;
  queryKey?: readonly string[];
  defaultPerPage?: number;
  pageSizeParam?: "perPage" | "per_page";
  supportsPagination?: boolean;
  fields: AdminListFilterField[];
}
