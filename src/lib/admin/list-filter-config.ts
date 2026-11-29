import { communityListFilterConfigs } from "../list-filters/list-filter-community-config";
import { contentListFilterConfigs } from "./list-filter-content-config";
import { operationsListFilterConfigs } from "./list-filter-operations-config";
import type { AdminListFilterConfig } from "./list-filter-types";

const ADMIN_LIST_FILTERS: Record<string, AdminListFilterConfig> = {
  ...contentListFilterConfigs,
  ...operationsListFilterConfigs,
  ...communityListFilterConfigs,
};

export function getAdminListFilterConfig(pathname: string): AdminListFilterConfig | undefined {
  const path = pathname.replace(/\/+$/, "").toLowerCase() || "/";
  return ADMIN_LIST_FILTERS[path];
}
