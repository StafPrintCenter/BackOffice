import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { getApiErrorMessage } from "@/lib/api/error";
import { Copy, FileText, MessageSquareText } from "lucide-react";
import { PageHeader } from "@/components/site";
import { Button } from "@/components/ui/button";
import {
  CreateReviewInvitationDialog,
  emptyReviewInvitationForm,
  ReviewInvitationTable,
  reviewInvitationSchema,
  type ReviewInvitationFormValues,
} from "@/components/pages/reviews/invites/home";
import { type AdminReviewInvitationPayload } from "@/data/reviewInvitations";
import { SITE } from "@/data/site";
import {
  useAdminReviewInvitationsList,
  useCreateAdminReviewInvitation,
} from "@/stores/useReviewInvitationsStore";
import { useAdminReviewFormsList } from "@/stores/useReviewFormsStore";
import { useAdminProjectsList } from "@/stores/useProjectsStore";

export const Route = createFileRoute("/_admin/reviews/invites/")({
  head: () => ({
    meta: [{ title: `Invitations | ${SITE.name}` }, { name: "robots", content: "noindex" }],
  }),
  component: AdminReviewInvites,
});

function AdminReviewInvites() {
  const navigate = useNavigate();
  const { items, isLoading } = useAdminReviewInvitationsList({ perPage: 100 });
  const { items: forms } = useAdminReviewFormsList({ perPage: 100 });
  const { items: projects } = useAdminProjectsList({ perPage: 100 });
  const createMutation = useCreateAdminReviewInvitation();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [form, setForm] = useState<ReviewInvitationFormValues>(emptyReviewInvitationForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const openCreate = () => {
    setForm(emptyReviewInvitationForm);
    setErrors({});
    setDialogOpen(true);
  };

  const submit = () => {
    const parsed = reviewInvitationSchema.safeParse(form);
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      parsed.error.issues.forEach((issue) => {
        nextErrors[String(issue.path[issue.path.length - 1])] = issue.message;
      });
      setErrors(nextErrors);
      return;
    }

    const payload: AdminReviewInvitationPayload = {
      review_form_id: parsed.data.review_form_id,
      project_id: parsed.data.project_mode === "existing" ? parsed.data.project_id : undefined,
      project_name: parsed.data.project_mode === "custom" ? parsed.data.project_name : undefined,
      client_name: parsed.data.client_name,
      client_email: parsed.data.client_email,
      max_responses: parsed.data.max_responses,
      expires_at: parsed.data.expires_at ? new Date(parsed.data.expires_at).toISOString() : undefined,
    };
    createMutation.mutate(payload, {
      onSuccess: () => {
        toast.success("Invitation créée");
        setDialogOpen(false);
      },
      onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la création de l'invitation")),
    });
  };

  const copyLink = (event: React.MouseEvent, id: string, link: string) => {
    event.stopPropagation();
    navigator.clipboard.writeText(link);
    setCopiedId(id);
    toast.success("Lien copié");
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <>
      <PageHeader
        title="Invitations"
        description="Invitez des clients à répondre à vos formulaires d'avis."
        actions={
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={() => navigate({ to: "/reviews/forms" })}>
              <FileText className="h-4 w-4" /> Gérer les formulaires
            </Button>
            <Button variant="outline" onClick={() => navigate({ to: "/reviews/responses" })}>
              <MessageSquareText className="h-4 w-4" /> Voir les réponses
            </Button>
          </div>
        }
      />
      <ReviewInvitationTable
        items={items}
        isLoading={isLoading}
        copiedId={copiedId}
        onCreate={openCreate}
        onView={(invitation) => navigate({ to: "/reviews/invites/$id", params: { id: invitation.id } })}
        onCopy={copyLink}
      />
      <CreateReviewInvitationDialog
        open={dialogOpen}
        form={form}
        errors={errors}
        forms={forms}
        projects={projects}
        isPending={createMutation.isPending}
        onOpenChange={setDialogOpen}
        onChange={setForm}
        onSubmit={submit}
      />
    </>
  );
}
