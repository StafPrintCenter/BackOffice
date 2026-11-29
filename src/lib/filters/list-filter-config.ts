import { communityListFilterConfigs } from "./community-config";
import { contentListFilterConfigs } from "../admin/list-filter-content-config";
import { operationsListFilterConfigs } from "../admin/list-filter-operations-config";
import type { AdminListFilterConfig } from "../admin/list-filter-types";

const ADMIN_LIST_FILTERS: Record<string, AdminListFilterConfig> = {
  ...contentListFilterConfigs,
  ...operationsListFilterConfigs,
  ...communityListFilterConfigs,
};

export function getAdminListFilterConfig(pathname: string): AdminListFilterConfig | undefined {
  const path = pathname.replace(/\/+$/, "").toLowerCase() || "/";
  return ADMIN_LIST_FILTERS[path];
}
