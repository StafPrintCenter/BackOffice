import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Ban, Loader2, RotateCcw, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { ConfirmDelete } from "@/components/site";
import { Button } from "@/components/ui/button";
import {
  BlockSubscriberDialog,
  SubscriberHistoryCards,
  SubscriberProfileCard,
} from "@/components/pages/newsletter/subscribers/detail";
import { getApiErrorMessage } from "@/lib/api/error";
import { SITE } from "@/data/site";
import {
  useAdminNewsletterSubscriberDetail,
  useBlockAdminNewsletterSubscriber,
  useDeleteAdminNewsletterSubscriber,
  useReactivateAdminNewsletterSubscriber,
} from "@/stores/useNewsletterSubscribersStore";

export const Route = createFileRoute("/_admin/newsletter/subscribers/$id")({
  head: () => ({
    meta: [
      { title: `Abonné | ${SITE.name}` },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: SubscriberDetail,
});

function SubscriberDetail() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const { item: subscriber, isLoading } = useAdminNewsletterSubscriberDetail(id);
  const removeMutation = useDeleteAdminNewsletterSubscriber();
  const blockMutation = useBlockAdminNewsletterSubscriber();
  const reactivateMutation = useReactivateAdminNewsletterSubscriber();
  const [toDelete, setToDelete] = useState(false);
  const [blockDialogOpen, setBlockDialogOpen] = useState(false);
  const [reason, setReason] = useState("");
  const [reasonError, setReasonError] = useState("");

  const openBlockDialog = () => {
    setReason("");
    setReasonError("");
    setBlockDialogOpen(true);
  };

  const submitBlock = () => {
    if (!subscriber) return;
    if (reason.trim().length < 2) {
      setReasonError("La raison est obligatoire.");
      return;
    }
    blockMutation.mutate(
      { id: subscriber.id, payload: { reason: reason.trim() } },
      {
        onSuccess: () => {
          toast.success("Abonné bloqué");
          setBlockDialogOpen(false);
        },
        onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors du blocage")),
      },
    );
  };

  const handleReactivate = () => {
    if (!subscriber) return;
    reactivateMutation.mutate(subscriber.id, {
      onSuccess: () => toast.success("Abonné réactivé"),
      onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la réactivation")),
    });
  };

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <Button variant="outline" size="sm" onClick={() => navigate({ to: "/newsletter/subscribers" })}>
          <ArrowLeft className="mr-1 h-4 w-4" /> Retour
        </Button>
        {!isLoading && subscriber && (
          <div className="flex items-center gap-2">
            {subscriber.isBlocked ? (
              <Button variant="outline" size="sm" onClick={handleReactivate} disabled={reactivateMutation.isPending}>
                {reactivateMutation.isPending
                  ? <Loader2 className="mr-1 h-4 w-4 animate-spin" />
                  : <RotateCcw className="mr-1 h-4 w-4 text-emerald-600" />}
                Réactiver
              </Button>
            ) : (
              <Button variant="outline" size="sm" className="text-destructive hover:bg-destructive/10 hover:text-destructive" onClick={openBlockDialog}>
                <Ban className="mr-1 h-4 w-4" /> Bloquer
              </Button>
            )}
            <Button variant="outline" size="sm" className="text-destructive hover:bg-destructive/10 hover:text-destructive" onClick={() => setToDelete(true)}>
              <Trash2 className="mr-1 h-4 w-4" /> Supprimer
            </Button>
          </div>
        )}
      </div>
      {isLoading ? (
        <div className="flex items-center justify-center py-24 text-muted-foreground">
          <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Chargement...
        </div>
      ) : !subscriber ? (
        <p className="text-muted-foreground">Abonné introuvable.</p>
      ) : (
        <div className="max-w-4xl space-y-6">
          <SubscriberProfileCard subscriber={subscriber} />
          <SubscriberHistoryCards subscriber={subscriber} />
        </div>
      )}
      {subscriber && (
        <>
          <BlockSubscriberDialog
            open={blockDialogOpen}
            onOpenChange={setBlockDialogOpen}
            reason={reason}
            reasonError={reasonError}
            isPending={blockMutation.isPending}
            onReasonChange={(value) => {
              setReason(value);
              if (reasonError) setReasonError("");
            }}
            onSubmit={submitBlock}
          />
          <ConfirmDelete
            open={toDelete}
            onOpenChange={setToDelete}
            onConfirm={() => removeMutation.mutate(subscriber.id, {
              onSuccess: () => {
                toast.success("Abonné supprimé");
                navigate({ to: "/newsletter/subscribers" });
              },
              onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la suppression")),
            })}
            title={`Supprimer l'abonné "${subscriber.email}" ?`}
          />
        </>
      )}
    </>
  );
}
