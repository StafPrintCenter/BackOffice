import { DataTable } from "@/components/site";
import type { APIAdminJobOffer } from "@/data/jobOffers";
import {
  getJobOfferStatusBadge,
  JOB_OFFER_CONTRACT_LABELS,
  JOB_OFFER_STATUS_LABELS,
  JOB_OFFER_WORK_MODE_LABELS,
} from "@/data/jobOffers";

export function JobOfferTable({
  items,
  isLoading,
  onCreate,
  onView,
  onDelete,
}: {
  items: APIAdminJobOffer[];
  isLoading: boolean;
  onCreate: () => void;
  onView: (row: APIAdminJobOffer) => void;
  onDelete: (row: APIAdminJobOffer) => void;
}) {
  return (
    <DataTable<APIAdminJobOffer>
      data={items}
      isLoading={isLoading}
      searchKeys={["title", "department", "location"]}
      createLabel="Nouvelle offre"
      onCreate={onCreate}
      onView={onView}
      onDelete={onDelete}
      columns={[
        {
          key: "title",
          label: "Poste",
          render: (row) => (
            <div>
              <div className="font-medium">{row.title}</div>
              <div className="text-xs text-muted-foreground">{row.slug}</div>
            </div>
          ),
        },
        {
          key: "department",
          label: "Département",
          render: (row) => <span className="text-xs">{row.department || "-"}</span>,
        },
        {
          key: "contractType",
          label: "Contrat",
          render: (row) => (
            <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium">
              {JOB_OFFER_CONTRACT_LABELS[row.contractType]}
            </span>
          ),
        },
        {
          key: "workMode",
          label: "Mode",
          render: (row) => (
            <div>
              <div className="text-xs font-medium">{JOB_OFFER_WORK_MODE_LABELS[row.workMode]}</div>
              {row.workMode !== "teletravail" && (
                <div className="text-xs text-muted-foreground">{row.location || "-"}</div>
              )}
            </div>
          ),
        },
        {
          key: "numPositions",
          label: "Postes",
          render: (row) => <span className="font-mono text-xs">{row.numPositions ?? "-"}</span>,
        },
        {
          key: "applicationsCount",
          label: "Candidatures",
          render: (row) => <span className="font-mono text-xs">{row.applicationsCount}</span>,
        },
        {
          key: "expiresAt",
          label: "Expire le",
          render: (row) => (
            <span className="text-xs text-muted-foreground">
              {row.expiresAt ? new Date(row.expiresAt).toLocaleDateString("fr-FR") : "-"}
            </span>
          ),
        },
        {
          key: "status",
          label: "Statut",
          render: (row) => (
            <span
              className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium ${getJobOfferStatusBadge(row.status)}`}
            >
              {JOB_OFFER_STATUS_LABELS[row.status]}
            </span>
          ),
        },
      ]}
    />
  );
}
