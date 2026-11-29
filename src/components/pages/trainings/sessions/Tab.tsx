import { useState } from "react";
import { Loader2 } from "lucide-react";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { useSessionsList } from "@/stores/useTrainingSessionsStore";
import {
  getAdminListBoolean,
  getAdminListPage,
  getAdminListString,
  useAdminListFilters,
} from "@/lib/admin/list-filters";
import {
  MODALITY_LABELS,
  SESSION_STATUS_LABELS,
  type SessionModality,
  type SessionStatus,
} from "@/data/trainingSessions";
import { Pager, SessionCard, SessionsFilters, type SessionsFiltersValue } from ".";

export function SessionsTab({ trainingId }: { trainingId?: string }) {
  const listFilters = useAdminListFilters("training-sessions");
  const statusValue = getAdminListString(listFilters.values, "status");
  const modalityValue = getAdminListString(listFilters.values, "modality");
  const filters: SessionsFiltersValue = {
    query: getAdminListString(listFilters.values, "query"),
    status:
      (Object.keys(SESSION_STATUS_LABELS) as SessionStatus[]).find(
        (value) => value === statusValue,
      ) ?? "",
    modality:
      (Object.keys(MODALITY_LABELS) as SessionModality[]).find(
        (value) => value === modalityValue,
      ) ?? "",
    upcoming: getAdminListBoolean(listFilters.values, "upcoming"),
    awaitingReview: getAdminListBoolean(listFilters.values, "awaitingReview"),
    from: getAdminListString(listFilters.values, "from"),
    to: getAdminListString(listFilters.values, "to"),
  };
  const page = getAdminListPage(listFilters.values, "page");
  const perPage = getAdminListPage(listFilters.values, "perPage", 12);
  const debouncedQuery = useDebouncedValue(filters.query, 400);

  const { sessions, meta, isLoading, isError } = useSessionsList({
    ...filters,
    query: debouncedQuery,
    trainingId,
    page,
    perPage,
  });
  const updateFilters = (value: SessionsFiltersValue) =>
    listFilters.update({
      query: value.query || undefined,
      status: value.status || undefined,
      modality: value.modality || undefined,
      upcoming: value.upcoming || undefined,
      awaitingReview: value.awaitingReview || undefined,
      from: value.from || undefined,
      to: value.to || undefined,
    });

  return (
    <>
      <SessionsFilters value={filters} onChange={updateFilters} />
      {isLoading ? (
        <div className="flex items-center justify-center gap-2 py-16 text-sm text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin" />
          Chargement…
        </div>
      ) : isError ? (
        <p className="text-sm text-destructive">Impossible de charger les sessions.</p>
      ) : sessions.length === 0 ? (
        <p className="rounded-xl border border-dashed py-16 text-center text-sm text-muted-foreground">
          Aucune session ne correspond.
        </p>
      ) : (
        <div className="max-w-4xl space-y-3">
          {sessions.map((s) => (
            <SessionCard key={s.id} session={s} />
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
