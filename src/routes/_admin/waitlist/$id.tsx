import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { getApiErrorMessage } from "@/lib/api/error";
import { ArrowLeft, Loader2, ShieldAlert, Trash2 } from "lucide-react";
import { ConfirmDelete } from "@/components/site";
import { Button } from "@/components/ui/button";
import {
  WaitlistContactCard,
  WaitlistPlatformCard,
  WaitlistProfileCard,
  WaitlistTimestampsCard,
} from "@/components/pages/waitlist/detail";
import { useAdminWaitlistDetail, useDeleteAdminWaitlist } from "@/stores/useWaitlistStore";
import { SITE } from "@/data/site";

export const Route = createFileRoute("/_admin/waitlist/$id")({
  head: () => ({
    meta: [
      { title: `Inscription liste d'attente | ${SITE.name}` },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: WaitlistEntryDetail,
});

function WaitlistEntryDetail() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const { item: entry, isLoading } = useAdminWaitlistDetail(id);
  const removeMutation = useDeleteAdminWaitlist();
  const [copied, setCopied] = useState(false);
  const [toDelete, setToDelete] = useState(false);

  const handleCopyEmail = async () => {
    if (!entry?.email) return;
    try {
      await navigator.clipboard.writeText(entry.email);
      setCopied(true);
      toast.success("Email copié dans le presse-papier");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Impossible de copier l'email");
    }
  };

  return (
    <>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Button variant="ghost" size="sm" onClick={() => navigate({ to: "/waitlist" })}>
            <ArrowLeft className="mr-1 size-4" /> Retour à la liste
          </Button>
          {entry && (
            <Button
              variant="outline"
              size="sm"
              className="text-destructive hover:bg-destructive/10"
              onClick={() => setToDelete(true)}
            >
              <Trash2 className="mr-1.5 size-4" /> Supprimer
            </Button>
          )}
        </div>
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-32 text-muted-foreground">
            <Loader2 className="mb-2 size-6 animate-spin text-primary" />
            <p className="text-sm font-medium">Chargement des détails...</p>
          </div>
        ) : !entry ? (
          <div className="rounded-2xl border bg-card p-12 text-center shadow-sm">
            <ShieldAlert className="mx-auto size-10 text-muted-foreground/60" />
            <h2 className="mt-3 text-lg font-semibold">Inscription introuvable</h2>
            <p className="mt-1 text-sm text-muted-foreground">L'entrée demandée n'existe pas ou a été supprimée.</p>
            <Button variant="outline" size="sm" className="mt-4" onClick={() => navigate({ to: "/waitlist" })}>
              Retourner aux inscriptions
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="space-y-6 lg:col-span-2">
              <WaitlistProfileCard entry={entry} copied={copied} onCopyEmail={handleCopyEmail} />
              <WaitlistContactCard entry={entry} />
            </div>
            <div className="space-y-6">
              <WaitlistPlatformCard platformName={entry.platformName} />
              <WaitlistTimestampsCard entry={entry} />
            </div>
          </div>
        )}
      </div>
      {entry && (
        <ConfirmDelete
          open={toDelete}
          onOpenChange={setToDelete}
          onConfirm={() => removeMutation.mutate(entry.id, {
            onSuccess: () => {
              toast.success("Inscription supprimée");
              navigate({ to: "/waitlist" });
            },
            onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la suppression")),
          })}
          title={`Supprimer "${entry.email}" ?`}
        />
      )}
    </>
  );
}
