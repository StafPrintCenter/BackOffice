import { Check, Copy } from "lucide-react";
import { DataTable } from "@/components/site";
import { Button } from "@/components/ui/button";
import type { APIAdminReviewInvitation } from "@/data/reviewInvitations";
import { REVIEW_INVITATION_STATUS_BADGES, REVIEW_INVITATION_STATUS_LABELS } from "@/data/reviewInvitations";

export function ReviewInvitationTable({
  items,
  isLoading,
  copiedId,
  onCreate,
  onView,
  onCopy,
}: {
  items: APIAdminReviewInvitation[];
  isLoading: boolean;
  copiedId: string | null;
  onCreate: () => void;
  onView: (invitation: APIAdminReviewInvitation) => void;
  onCopy: (event: React.MouseEvent, id: string, link: string) => void;
}) {
  return (
    <DataTable<APIAdminReviewInvitation>
      data={items}
      isLoading={isLoading}
      searchKeys={["clientName", "clientEmail", "reviewForm", "projectName"]}
      createLabel="Nouvelle invitation"
      onCreate={onCreate}
      onView={onView}
      columns={[
        {
          key: "clientName",
          label: "Client",
          render: (invitation) => (
            <div>
              <div className="font-medium">{invitation.clientName}</div>
              <div className="text-xs text-muted-foreground">{invitation.clientEmail}</div>
            </div>
          ),
        },
        { key: "reviewForm", label: "Formulaire", render: (invitation) => <span className="text-xs">{invitation.reviewForm}</span> },
        { key: "project", label: "Projet", render: (invitation) => <span className="text-xs">{invitation.project ?? invitation.projectName ?? "-"}</span> },
        {
          key: "status",
          label: "Statut",
          render: (invitation) => (
            <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${REVIEW_INVITATION_STATUS_BADGES[invitation.status] ?? "bg-muted text-muted-foreground"}`}>
              {REVIEW_INVITATION_STATUS_LABELS[invitation.status] ?? invitation.status}
            </span>
          ),
        },
        {
          key: "responsesCount",
          label: "Réponses",
          render: (invitation) => <span className="text-xs">{invitation.responsesCount} / {invitation.maxResponses}</span>,
        },
        {
          key: "expiresAt",
          label: "Expire le",
          render: (invitation) => (
            <span className="text-xs text-muted-foreground">
              {invitation.expiresAt
                ? new Date(invitation.expiresAt.replace("Z", "")).toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "short" })
                : "-"}
            </span>
          ),
        },
        {
          key: "link",
          label: "Lien",
          render: (invitation) => (
            <Button size="icon" variant="ghost" onClick={(event) => onCopy(event, invitation.id, invitation.link)}>
              {copiedId === invitation.id
                ? <Check className="h-4 w-4 text-emerald-600" />
                : <Copy className="h-4 w-4" />}
            </Button>
          ),
        },
      ]}
    />
  );
}
