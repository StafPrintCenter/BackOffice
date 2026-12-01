import { DataTable } from "@/components/site";
import type { APIAdminReviewResponseListItem } from "@/data/reviewResponses";
import {
  REVIEW_PUBLICATION_STATUS_BADGES,
  REVIEW_PUBLICATION_STATUS_LABELS,
} from "@/data/reviewResponses";

export function ReviewResponseTable({
  items,
  isLoading,
  onView,
}: {
  items: APIAdminReviewResponseListItem[];
  isLoading: boolean;
  onView: (response: APIAdminReviewResponseListItem) => void;
}) {
  return (
    <DataTable<APIAdminReviewResponseListItem>
      data={items}
      isLoading={isLoading}
      searchKeys={["clientName", "clientEmail", "reviewForm", "projectName"]}
      onView={onView}
      columns={[
        {
          key: "clientName",
          label: "Client",
          render: (response) => (
            <div>
              <div className="font-medium">{response.clientName}</div>
              <div className="text-xs text-muted-foreground">{response.clientEmail}</div>
            </div>
          ),
        },
        { key: "reviewForm", label: "Formulaire", render: (response) => <span className="text-xs">{response.reviewForm}</span> },
        { key: "project", label: "Projet", render: (response) => <span className="text-xs">{response.project ?? response.projectName ?? "-"}</span> },
        {
          key: "allowPublication",
          label: "Publication",
          render: (response) => (
            <span className={`text-xs ${response.allowPublication ? "text-emerald-600" : "text-muted-foreground"}`}>
              {response.allowPublication ? "Autorisée" : "Refusée"}
            </span>
          ),
        },
        {
          key: "publicationStatus",
          label: "Statut",
          render: (response) => (
            <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${REVIEW_PUBLICATION_STATUS_BADGES[response.publicationStatus] ?? "bg-muted text-muted-foreground"}`}>
              {REVIEW_PUBLICATION_STATUS_LABELS[response.publicationStatus] ?? response.publicationStatus}
            </span>
          ),
        },
        {
          key: "submittedAt",
          label: "Soumise le",
          render: (response) => <span className="text-xs text-muted-foreground">{new Date(response.submittedAt).toLocaleString()}</span>,
        },
      ]}
    />
  );
}
