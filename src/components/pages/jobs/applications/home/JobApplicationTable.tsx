import { DataTable } from "@/components/site";
import type { APIAdminJobApplication } from "@/data/jobApplications";
import {
  getJobApplicationStatusBadge,
  JOB_APPLICATION_STATUS_LABELS,
} from "@/data/jobApplications";
import type { APIAdminJobOffer } from "@/data/jobOffers";

export function JobApplicationTable({
  items,
  jobOffers,
  isLoading,
  onView,
}: {
  items: APIAdminJobApplication[];
  jobOffers: APIAdminJobOffer[];
  isLoading: boolean;
  onView: (row: APIAdminJobApplication) => void;
}) {
  return (
    <DataTable<APIAdminJobApplication>
      data={items}
      isLoading={isLoading}
      searchKeys={["firstName", "lastName", "email", "jobOffer"]}
      filterOptions={{
        job_offer_id: jobOffers.map((offer) => ({ value: offer.id, label: offer.title })),
      }}
      onView={onView}
      columns={[
        {
          key: "jobOffer",
          label: "Offre",
          render: (row) => <span className="text-xs font-medium">{row.jobOffer}</span>,
        },
        {
          key: "firstName",
          label: "Candidat",
          render: (row) => (
            <span className="text-xs font-medium">
              {row.firstName} {row.lastName}
            </span>
          ),
        },
        {
          key: "contact",
          label: "Contacts",
          render: (row) => (
            <div>
              <div className="font-medium">{row.email}</div>
              <div className="text-xs text-muted-foreground">{row.phone}</div>
            </div>
          ),
        },
        {
          key: "educationLevel",
          label: "Niveau",
          render: (row) => <span className="text-xs">{row.educationLevel}</span>,
        },
        {
          key: "createdAt",
          label: "Reçue le",
          render: (row) => (
            <span className="text-xs text-muted-foreground">
              {new Date(row.createdAt).toLocaleString("fr-FR", {
                dateStyle: "short",
                timeStyle: "short",
              })}
            </span>
          ),
        },
        {
          key: "status",
          label: "Statut",
          render: (row) => (
            <span
              className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${getJobApplicationStatusBadge(row.status)}`}
            >
              {JOB_APPLICATION_STATUS_LABELS[row.status]}
            </span>
          ),
        },
      ]}
    />
  );
}
