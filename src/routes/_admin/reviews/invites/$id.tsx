import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { getApiErrorMessage } from "@/lib/api/error";
import { ArrowLeft, Ban, Check, Copy, Loader2, Send, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  InvitationDatesCard,
  InvitationDetailsCard,
  InvitationOriginCard,
  InvitationRecipientCard,
} from "@/components/pages/reviews/invites/detail";
import { useAdminReviewInvitationDetail, useResendAdminReviewInvitation, useRevokeAdminReviewInvitation } from "@/stores/useReviewInvitationsStore";
import { SITE } from "@/data/site";

export const Route = createFileRoute("/_admin/reviews/invites/$id")({
  head: () => ({
    meta: [{ title: `Invitation | ${SITE.name}` }, { name: "robots", content: "noindex" }],
  }),
  component: InvitationDetail,
});

function InvitationDetail() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const { item: invitation, isLoading } = useAdminReviewInvitationDetail(id);
  const revokeMutation = useRevokeAdminReviewInvitation();
  const resendMutation = useResendAdminReviewInvitation();
  const [copied, setCopied] = useState(false);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-32 text-muted-foreground">
        <Loader2 className="mb-2 size-6 animate-spin text-primary" />
        <p className="text-sm font-medium">Chargement...</p>
      </div>
    );
  }

  if (!invitation) {
    return (
      <div className="space-y-6">
        <Button variant="ghost" size="sm" onClick={() => navigate({ to: "/reviews/invites" })}>
          <ArrowLeft className="mr-1 size-4" /> Retour
        </Button>
        <div className="rounded-2xl border bg-card p-12 text-center shadow-sm">
          <ShieldAlert className="mx-auto size-10 text-muted-foreground/60" />
          <h2 className="mt-3 text-lg font-semibold">Invitation introuvable</h2>
          <p className="mt-1 text-sm text-muted-foreground">L'invitation demandée n'existe pas ou a été supprimée.</p>
        </div>
      </div>
    );
  }

  const canRevoke = invitation.status !== "revoked" && invitation.status !== "completed";
  const canResend = invitation.status !== "revoked" && invitation.status !== "completed";

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(invitation.link);
      setCopied(true);
      toast.success("Lien copié dans le presse-papier");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Impossible de copier le lien");
    }
  };

  const handleRevoke = () => {
    revokeMutation.mutate(invitation.id, {
      onSuccess: () => toast.success("Invitation révoquée"),
      onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la révocation")),
    });
  };

  const handleResend = () => {
    resendMutation.mutate(invitation.id, {
      onSuccess: () => toast.success("Invitation renvoyée"),
      onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors du renvoi de l'invitation")),
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button variant="ghost" size="sm" onClick={() => navigate({ to: "/reviews/invites" })}>
          <ArrowLeft className="mr-1 size-4" /> Retour
        </Button>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" onClick={copyLink}>
            {copied ? <Check className="mr-1.5 size-4 text-emerald-500" /> : <Copy className="mr-1.5 size-4" />}
            {copied ? "Copié !" : "Copier le lien"}
          </Button>
          <Button variant="outline" size="sm" onClick={handleResend} disabled={!canResend || resendMutation.isPending}>
            <Send className="mr-1.5 size-4" /> Renvoyer
          </Button>
          {canRevoke && (
            <Button variant="outline" size="sm" className="text-destructive hover:bg-destructive/10" onClick={handleRevoke} disabled={revokeMutation.isPending}>
              <Ban className="mr-1.5 size-4" /> Révoquer
            </Button>
          )}
        </div>
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <InvitationRecipientCard invitation={invitation} copied={copied} onCopy={copyLink} />
          <InvitationDetailsCard invitation={invitation} />
        </div>
        <div className="space-y-6">
          <InvitationOriginCard createdBy={invitation.createdBy} />
          <InvitationDatesCard createdAt={invitation.createdAt} expiresAt={invitation.expiresAt} />
        </div>
      </div>
    </div>
  );
}
