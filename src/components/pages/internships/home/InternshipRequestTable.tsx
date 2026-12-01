import { DataTable } from "@/components/site";
import type { APIAdminInternshipRequest } from "@/data/internshipRequests";
import {
  getInternshipRequestStatusBadge,
  INTERNSHIP_REQUEST_STATUS_LABELS,
} from "@/data/internshipRequests";

export function InternshipRequestTable({
  items,
  isLoading,
  onView,
}: {
  items: APIAdminInternshipRequest[];
  isLoading: boolean;
  onView: (row: APIAdminInternshipRequest) => void;
}) {
  return (
    <DataTable<APIAdminInternshipRequest>
      data={items}
      isLoading={isLoading}
      searchKeys={["firstName", "lastName", "email", "institution", "fieldOfStudy"]}
      onView={onView}
      columns={[
        {
          key: "firstName",
          label: "Candidat",
          render: (row) => (
            <div>
              <div className="font-medium">
                {row.firstName} {row.lastName}
              </div>
              <div className="text-xs text-muted-foreground">{row.email}</div>
            </div>
          ),
        },
        {
          key: "institution",
          label: "Établissement",
          render: (row) => (
            <div>
              <div className="text-xs font-medium">{row.institution || "-"}</div>
              <div className="text-xs text-muted-foreground">{row.fieldOfStudy || ""}</div>
            </div>
          ),
        },
        {
          key: "duration",
          label: "Durée souhaitée",
          render: (row) => <span className="text-xs">{row.duration || "-"}</span>,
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
              className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${getInternshipRequestStatusBadge(row.status)}`}
            >
              {INTERNSHIP_REQUEST_STATUS_LABELS[row.status]}
            </span>
          ),
        },
      ]}
    />
  );
}
