import { Loader2 } from "lucide-react";
import { Pager } from "@/components/pages/trainings/sessions/Pager";
import { useReportsList } from "@/stores/useCommunityAdminStore";
import { ReportsFilters, type ReportsFiltersValue } from "./ReportsFilters";
import { ReportCard } from "./ReportCard";
import {
  getAdminListPage,
  getAdminListString,
  useAdminListFilters,
} from "@/lib/admin/list-filters";
import {
  REPORT_LEVEL_LABELS,
  REPORT_STATUS_LABELS,
  TARGET_TYPE_LABELS,
  type ReportLevel,
  type ReportStatus,
  type ReportTargetType,
} from "@/data/communityAdmin";
import { REPORT_REASONS } from "@/data/community";

export function ReportsList() {
  const listFilters = useAdminListFilters("community-reports");
  const statusValue = getAdminListString(listFilters.values, "status", "pending");
  const levelValue = getAdminListString(listFilters.values, "level");
  const targetValue = getAdminListString(listFilters.values, "targetType");
  const filters: ReportsFiltersValue = {
    status:
      (Object.keys(REPORT_STATUS_LABELS) as ReportStatus[]).find(
        (value) => value === statusValue,
      ) ?? "pending",
    level:
      (Object.keys(REPORT_LEVEL_LABELS) as ReportLevel[]).find((value) => value === levelValue) ??
      "",
    reason:
      REPORT_REASONS.find((value) => value === getAdminListString(listFilters.values, "reason")) ??
      "",
    targetType:
      (Object.keys(TARGET_TYPE_LABELS) as ReportTargetType[]).find(
        (value) => value === targetValue,
      ) ?? "",
    trainingId: getAdminListString(listFilters.values, "trainingId"),
  };
  const page = getAdminListPage(listFilters.values, "page");
  const perPage = getAdminListPage(listFilters.values, "perPage", 12);
  const { reports, stats, meta, isLoading, isError } = useReportsList({
    ...filters,
    page,
    perPage,
  });
  const updateFilters = (value: ReportsFiltersValue) => {
    listFilters.update({
      status: value.status || undefined,
      level: value.level || undefined,
      reason: value.reason || undefined,
      targetType: value.targetType || undefined,
      trainingId: value.trainingId || undefined,
    });
  };

  return (
    <>
      {stats && (
        <p className="mb-3 text-xs text-muted-foreground">
          {stats.pending} en attente · {stats.resolved} traité(s) · {stats.dismissed} rejeté(s)
        </p>
      )}
      <ReportsFilters value={filters} onChange={updateFilters} />

      {isLoading ? (
        <div className="flex items-center justify-center gap-2 py-16 text-sm text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin" /> Chargement…
        </div>
      ) : isError ? (
        <p className="text-sm text-destructive">Impossible de charger les signalements.</p>
      ) : reports.length === 0 ? (
        <p className="rounded-xl border border-dashed py-16 text-center text-sm text-muted-foreground">
          Aucun signalement ne correspond.
        </p>
      ) : (
        <div className="max-w-3xl space-y-4">
          {reports.map((r) => (
            <ReportCard key={r.id} report={r} />
          ))}
        </div>
      )}
      {meta && (
        <Pager
          page={meta.currentPage}
          lastPage={meta.lastPage}
          total={meta.total}
          onChange={(nextPage) => listFilters.update({ page: nextPage })}
        />
      )}
    </>
  );
}
