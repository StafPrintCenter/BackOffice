import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Clock, Loader2, UserCheck } from "lucide-react";
import { FilePreviewModal } from "@/components/site";
import {
  InternshipRequestContent,
  InternshipRequestDetailHeader,
  InternshipRequestStatusCard,
  RequestInfoDialog,
  useInternshipRequestDetailController,
} from "@/components/pages/internships/detail";
import { SITE } from "@/data/site";
import { formatShortDate } from "@/lib/formatDate";

export const Route = createFileRoute("/_admin/internships/$id")({
  head: () => ({
    meta: [{ title: `Demande de stage | ${SITE.name}` }, { name: "robots", content: "noindex" }],
  }),
  component: InternshipRequestDetail,
});

function InternshipRequestDetail() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const detail = useInternshipRequestDetailController(id);

  return (
    <>
      <InternshipRequestDetailHeader
        request={detail.request}
        isAccepting={detail.isAccepting}
        isRejecting={detail.isRejecting}
        onBack={() => navigate({ to: "/internships" })}
        onRequestInfo={() => detail.setInfoOpen(true)}
        onAccept={detail.handleAccept}
        onReject={detail.handleReject}
      />
      {detail.isLoading ? (
        <div className="flex items-center justify-center py-24 text-muted-foreground">
          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
          Chargement...
        </div>
      ) : !detail.request ? (
        <p className="text-muted-foreground">Demande introuvable.</p>
      ) : (
        <div className="mx-auto max-w-5xl space-y-6">
          <div className="grid gap-6 lg:grid-cols-3">
            <InternshipRequestContent
              request={detail.request}
              cvUrl={detail.cvUrl}
              onPreview={detail.setPreviewFile}
            />
            <div className="space-y-6">
              <InternshipRequestStatusCard
                request={detail.request}
                form={detail.form}
                isEditing={detail.isEditing}
                isFinalized={!!detail.isFinalized}
                isPending={detail.isUpdatingStatus}
                onEdit={() => detail.setIsEditing(true)}
                onChange={detail.setForm}
                onSave={detail.handleSave}
                onCancel={detail.handleCancel}
              />
              {(detail.request.reviewedBy || detail.request.reviewedAt) && (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-card p-4 text-xs text-muted-foreground">
                  {detail.request.reviewedBy && (
                    <div className="flex items-center gap-1.5">
                      <UserCheck className="h-4 w-4 text-primary" />
                      <span>
                        Traité par : <b className="text-foreground">{detail.request.reviewedBy}</b>
                      </span>
                    </div>
                  )}
                  {detail.request.reviewedAt && (
                    <div className="flex items-center gap-1.5">
                      <Clock className="h-4 w-4 text-primary" />
                      <span>
                        Le :{" "}
                        <b className="text-foreground">
                          {formatShortDate(detail.request.reviewedAt)}
                        </b>
                      </span>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      <RequestInfoDialog
        open={detail.infoOpen}
        message={detail.infoMessage}
        editableFields={detail.infoEditableFields}
        error={detail.infoError}
        isPending={detail.isRequestingInfo}
        onOpenChange={detail.handleInfoOpenChange}
        onMessageChange={detail.setInfoMessage}
        onEditableFieldsChange={detail.setInfoEditableFields}
        onSubmit={detail.submitRequestInfo}
      />
      <FilePreviewModal
        url={detail.previewFile?.url ?? null}
        title={detail.previewFile?.title ?? ""}
        onClose={() => detail.setPreviewFile(null)}
      />
    </>
  );
}
