import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { getApiErrorMessage } from "@/lib/api/error";
import {
  ArrowLeft, CheckCircle2, GraduationCap, Loader2, Mail, MessageCircleQuestion,
  Phone, XCircle
} from "lucide-react";
import { FilePreviewModal } from "@/components/site";
import { Button } from "@/components/ui/button";
import {
  InternshipRequestContent,
  InternshipRequestStatusCard,
  RequestInfoDialog,
} from "@/components/pages/internships/detail";
import {
  useAcceptAdminInternshipRequest,
  useAdminInternshipRequestDetail,
  useRejectAdminInternshipRequest,
  useRequestInfoAdminInternshipRequest,
  useUpdateAdminInternshipRequestStatus,
} from "@/stores/useInternshipRequestsStore";
import type {
  AdminInternshipRequestStatusPayload,
  InternshipEditableField,
  InternshipRequestManualStatus,
} from "@/data/internshipRequests";
import {
  getInternshipRequestStatusBadge,
  INTERNSHIP_REQUEST_STATUS_LABELS,
} from "@/data/internshipRequests";
import { SITE } from "@/data/site";
import { resolveStorageUrl } from "@/lib/api/file";

export const Route = createFileRoute("/_admin/internships/$id")({
  head: () => ({
    meta: [{ title: `Demande de stage | ${SITE.name}` }, { name: "robots", content: "noindex" }],
  }),
  component: InternshipRequestDetail,
});

function isManualStatus(status?: string): status is InternshipRequestManualStatus {
  return status === "pending" || status === "under_review";
}

function InternshipRequestDetail() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const { item: request, isLoading } = useAdminInternshipRequestDetail(id);
  const updateStatus = useUpdateAdminInternshipRequestStatus();
  const requestInfoMutation = useRequestInfoAdminInternshipRequest();
  const acceptMutation = useAcceptAdminInternshipRequest();
  const rejectMutation = useRejectAdminInternshipRequest();
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState<AdminInternshipRequestStatusPayload | null>(null);
  const [infoOpen, setInfoOpen] = useState(false);
  const [infoMessage, setInfoMessage] = useState("");
  const [infoError, setInfoError] = useState("");
  const [infoEditableFields, setInfoEditableFields] = useState<InternshipEditableField[]>([]);
  const [previewFile, setPreviewFile] = useState<{ url: string; title: string } | null>(null);

  useEffect(() => {
    if (request && !form && isManualStatus(request.status)) {
      setForm({ status: request.status, admin_notes: request.adminNotes ?? "" });
    }
  }, [request, form]);

  const handleCancel = () => {
    if (request && isManualStatus(request.status)) {
      setForm({ status: request.status, admin_notes: request.adminNotes ?? "" });
    }
    setIsEditing(false);
  };
  const handleSave = () => {
    if (!form) return;
    updateStatus.mutate(
      { id, payload: form },
      {
        onSuccess: () => {
          toast.success("Demande mise à jour");
          setIsEditing(false);
        },
        onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la mise à jour")),
      },
    );
  };
  const submitRequestInfo = () => {
    if (!infoMessage.trim()) {
      setInfoError("Le message est requis");
      return;
    }
    if (infoEditableFields.length === 0) {
      setInfoError("Sélectionnez au moins un champ à modifier");
      return;
    }
    setInfoError("");
    requestInfoMutation.mutate(
      {
        id,
        payload: { message: infoMessage.trim(), editable_fields: infoEditableFields },
      },
      {
        onSuccess: () => {
          toast.success("Demande d'informations envoyée");
          setInfoOpen(false);
          setInfoMessage("");
          setInfoEditableFields([]);
        },
        onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de l'envoi")),
      },
    );
  };
  const handleAccept = () =>
    acceptMutation.mutate(id, {
      onSuccess: () => toast.success("Demande acceptée"),
      onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de l'acceptation")),
    });
  const handleReject = () =>
    rejectMutation.mutate(id, {
      onSuccess: () => toast.success("Demande rejetée"),
      onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors du rejet")),
    });

  const isFinalized = request?.status === "accepted" || request?.status === "rejected";
  const cvUrl = resolveStorageUrl(request?.cvUrl);

  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <Button variant="outline" size="sm" onClick={() => navigate({ to: "/internships" })}>
          <ArrowLeft className="mr-1 h-4 w-4" />
          Retour
        </Button>
        {request && !isFinalized && (
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => setInfoOpen(true)}>
              <MessageCircleQuestion className="mr-1 h-4 w-4" />
              Demander des infos
            </Button>
            <Button size="sm" onClick={handleAccept} disabled={acceptMutation.isPending}>
              <CheckCircle2 className="mr-1 h-4 w-4" />
              Accepter
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="border-destructive/30 text-destructive hover:bg-destructive/10"
              onClick={handleReject}
              disabled={rejectMutation.isPending}
            >
              <XCircle className="mr-1 h-4 w-4" />
              Rejeter
            </Button>
          </div>
        )}
      </div>
      {isLoading ? (
        <div className="flex items-center justify-center py-24 text-muted-foreground">
          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
          Chargement...
        </div>
      ) : !request ? (
        <p className="text-muted-foreground">Demande introuvable.</p>
      ) : (
        <div className="max-w-5xl space-y-6">
          <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border bg-card p-6">
            <div>
              <span
                className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${getInternshipRequestStatusBadge(request.status)}`}
              >
                {INTERNSHIP_REQUEST_STATUS_LABELS[request.status]}
              </span>
              <h1 className="mt-2 font-display text-2xl font-bold">
                {request.firstName} {request.lastName}
              </h1>
              <div className="mt-1 flex flex-wrap items-center gap-4 text-sm">
                <a
                  href={`mailto:${request.email}`}
                  className="inline-flex items-center gap-1.5 text-primary hover:underline"
                >
                  <Mail className="h-3.5 w-3.5" />
                  {request.email}
                </a>
                <a
                  href={`tel:${request.phone}`}
                  className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-primary"
                >
                  <Phone className="h-3.5 w-3.5" />
                  {request.phone}
                </a>
                {request.institution && (
                  <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                    <GraduationCap className="h-3.5 w-3.5" />
                    {request.institution}
                  </span>
                )}
              </div>
            </div>
          </section>
          <div className="grid gap-6 lg:grid-cols-3">
            <InternshipRequestContent request={request} cvUrl={cvUrl} onPreview={setPreviewFile} />
            <div className="space-y-6">
              <InternshipRequestStatusCard
                request={request}
                form={form}
                isEditing={isEditing}
                isFinalized={!!isFinalized}
                isPending={updateStatus.isPending}
                onEdit={() => setIsEditing(true)}
                onChange={setForm}
                onSave={handleSave}
                onCancel={handleCancel}
              />
            </div>
          </div>
        </div>
      )}
      <RequestInfoDialog
        open={infoOpen}
        message={infoMessage}
        editableFields={infoEditableFields}
        error={infoError}
        isPending={requestInfoMutation.isPending}
        onOpenChange={(open) => {
          setInfoOpen(open);
          if (!open) {
            setInfoError("");
            setInfoEditableFields([]);
          }
        }}
        onMessageChange={setInfoMessage}
        onEditableFieldsChange={setInfoEditableFields}
        onSubmit={submitRequestInfo}
      />
      <FilePreviewModal
        url={previewFile?.url ?? null}
        title={previewFile?.title ?? ""}
        onClose={() => setPreviewFile(null)}
      />
    </>
  );
}
