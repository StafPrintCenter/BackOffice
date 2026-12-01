import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { getApiErrorMessage } from "@/lib/api/error";
import { ArrowLeft, Briefcase, CheckCircle2, Loader2, Mail, Phone, XCircle } from "lucide-react";
import { FilePreviewModal } from "@/components/site";
import { Button } from "@/components/ui/button";
import {
  JobApplicationContent,
  JobApplicationStatusCard,
} from "@/components/pages/jobs/applications/detail";
import {
  useAdminJobApplicationDetail,
  useAcceptAdminJobApplication,
  useRejectAdminJobApplication,
  useUpdateAdminJobApplicationStatus,
} from "@/stores/useJobApplicationsStore";
import type { AdminJobApplicationStatusPayload } from "@/data/jobApplications";
import {
  getJobApplicationStatusBadge,
  JOB_APPLICATION_STATUS_LABELS,
} from "@/data/jobApplications";
import { SITE } from "@/data/site";
import { resolveStorageUrl } from "@/lib/api/file";

export const Route = createFileRoute("/_admin/jobs/applications/$id")({
  head: () => ({
    meta: [{ title: `Candidature | ${SITE.name}` }, { name: "robots", content: "noindex" }],
  }),
  component: JobApplicationDetail,
});

function JobApplicationDetail() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const { item: application, isLoading } = useAdminJobApplicationDetail(id);
  const updateStatus = useUpdateAdminJobApplicationStatus();
  const acceptMutation = useAcceptAdminJobApplication();
  const rejectMutation = useRejectAdminJobApplication();
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState<AdminJobApplicationStatusPayload | null>(null);
  const [previewFile, setPreviewFile] = useState<{ url: string; title: string } | null>(null);

  const isManualStatus = (status: string): status is AdminJobApplicationStatusPayload["status"] =>
    status === "pending" || status === "reviewing" || status === "shortlisted";

  useEffect(() => {
    if (application && !form && isManualStatus(application.status)) {
      setForm({ status: application.status, admin_notes: application.adminNotes ?? "" });
    }
  }, [application, form]);

  const handleCancel = () => {
    if (application && isManualStatus(application.status)) {
      setForm({ status: application.status, admin_notes: application.adminNotes ?? "" });
    }
    setIsEditing(false);
  };
  const handleSave = () => {
    if (!form) return;
    updateStatus.mutate(
      { id, payload: form },
      {
        onSuccess: () => {
          toast.success("Candidature mise à jour");
          setIsEditing(false);
        },
        onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la mise à jour")),
      },
    );
  };
  const handleAccept = () =>
    acceptMutation.mutate(id, {
      onSuccess: () => toast.success("Candidature acceptée"),
      onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de l'acceptation")),
    });
  const handleReject = () =>
    rejectMutation.mutate(id, {
      onSuccess: () => toast.success("Candidature rejetée"),
      onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors du rejet")),
    });

  const isFinalized = application?.status === "accepted" || application?.status === "rejected";
  const cvUrl = resolveStorageUrl(application?.cvUrl);
  const coverLetterUrl = resolveStorageUrl(application?.coverLetterFileUrl);

  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <Button variant="outline" size="sm" onClick={() => navigate({ to: "/jobs/applications" })}>
          <ArrowLeft className="mr-1 h-4 w-4" />
          Retour
        </Button>
        {application && !isFinalized && (
          <div className="flex gap-2">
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
      ) : !application ? (
        <p className="text-muted-foreground">Candidature introuvable.</p>
      ) : (
        <div className="max-w-5xl space-y-6">
          <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border bg-card p-6">
            <div>
              <div className="flex items-center gap-2">
                <Link
                  to="/jobs/offers/$id"
                  params={{ id: application.jobOfferId }}
                  className="inline-flex items-center gap-1.5 rounded bg-muted px-2.5 py-1 text-xs font-semibold hover:underline"
                >
                  <Briefcase className="h-3.5 w-3.5" />
                  {application.jobOffer}
                </Link>
                <span
                  className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${getJobApplicationStatusBadge(application.status)}`}
                >
                  {JOB_APPLICATION_STATUS_LABELS[application.status]}
                </span>
              </div>
              <h1 className="mt-2 font-display text-2xl font-bold">
                {application.firstName} {application.lastName}
              </h1>
              <div className="mt-1 flex flex-wrap items-center gap-4 text-sm">
                <a
                  href={`mailto:${application.email}`}
                  className="inline-flex items-center gap-1.5 text-primary hover:underline"
                >
                  <Mail className="h-3.5 w-3.5" />
                  {application.email}
                </a>
                <a
                  href={`tel:${application.phone}`}
                  className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-primary"
                >
                  <Phone className="h-3.5 w-3.5" />
                  {application.phone}
                </a>
              </div>
            </div>
          </section>
          <div className="grid gap-6 lg:grid-cols-3">
            <JobApplicationContent
              application={application}
              cvUrl={cvUrl}
              coverLetterUrl={coverLetterUrl}
              onPreview={setPreviewFile}
            />
            <div className="space-y-6">
              <JobApplicationStatusCard
                application={application}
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
      <FilePreviewModal
        url={previewFile?.url ?? null}
        title={previewFile?.title ?? ""}
        onClose={() => setPreviewFile(null)}
      />
    </>
  );
}
