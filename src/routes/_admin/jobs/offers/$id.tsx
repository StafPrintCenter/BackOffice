import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { getApiErrorMessage } from "@/lib/api/error";
import { ArrowLeft, Ban, CheckCircle, Loader2, Pencil, Rocket, Save, Trash2, X } from "lucide-react";
import { ConfirmDelete } from "@/components/site";
import { Button } from "@/components/ui/button";
import {
  JobOfferEditContent,
  JobOfferReadContent,
  toJobOfferEditForm,
  type JobOfferEditForm,
} from "@/components/pages/jobs/offers/detail";
import {
  useAdminJobOfferDetailWithApplicants,
  useDeleteAdminJobOffer,
  useDisableAdminJobOffer,
  usePublishAdminJobOffer,
  useReactivateAdminJobOffer,
  useUpdateAdminJobOffer,
} from "@/stores/useJobOffersStore";
import type { AdminJobOfferUpdatePayload } from "@/data/jobOffers";
import { SITE } from "@/data/site";

export const Route = createFileRoute("/_admin/jobs/offers/$id")({
  head: () => ({
    meta: [{ title: `Offre d'emploi | ${SITE.name}` }, { name: "robots", content: "noindex" }],
  }),
  component: JobOfferDetail,
});

function JobOfferDetail() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const { offer, applicants, isLoading } = useAdminJobOfferDetailWithApplicants(id);
  const updateMutation = useUpdateAdminJobOffer();
  const removeMutation = useDeleteAdminJobOffer();
  const publishMutation = usePublishAdminJobOffer();
  const disableMutation = useDisableAdminJobOffer();
  const reactivateMutation = useReactivateAdminJobOffer();
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState<JobOfferEditForm | null>(null);
  const [toDelete, setToDelete] = useState(false);

  useEffect(() => {
    if (offer && !form) setForm(toJobOfferEditForm(offer));
  }, [offer, form]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-24 text-muted-foreground">
        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
        Chargement...
      </div>
    );
  }
  if (!offer || !form) {
    return (
      <>
        <div className="mb-6">
          <Button variant="outline" size="sm" onClick={() => navigate({ to: "/jobs/offers" })}>
            <ArrowLeft className="mr-1 h-4 w-4" />
            Retour
          </Button>
        </div>
        <p className="text-muted-foreground">Offre introuvable.</p>
      </>
    );
  }

  const isDraft = offer.status === "draft";
  const isPublished = offer.status === "published";
  const isDisabled = offer.status === "disabled";

  const handleSave = () => {
    const payload: AdminJobOfferUpdatePayload = {
      title: form.title,
      summary: form.summary,
      department: form.department || undefined,
      work_mode: form.workMode,
      location: form.workMode === "teletravail" ? undefined : form.location || undefined,
      num_positions: form.numPositions ? Number(form.numPositions) : undefined,
      description: form.description,
      missions: form.missions.map((mission) => mission.trim()).filter(Boolean),
      education_level: form.educationLevel || undefined,
      expires_at: form.expiresAt ? new Date(form.expiresAt).toISOString() : undefined,
    };
    updateMutation.mutate(
      { id: offer.id, payload },
      {
        onSuccess: () => {
          toast.success("Offre modifiée");
          setIsEditing(false);
        },
        onError: (error) =>
          toast.error(getApiErrorMessage(error, "Erreur lors de la modification")),
      },
    );
  };

  const handlePublish = () =>
    publishMutation.mutate(offer.id, {
      onSuccess: () => toast.success("Offre publiée"),
      onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la publication")),
    });
  const handleDisable = () =>
    disableMutation.mutate(offer.id, {
      onSuccess: () => toast.success("Offre désactivée"),
      onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la désactivation")),
    });
  const handleReactivate = () =>
    reactivateMutation.mutate(offer.id, {
      onSuccess: () => toast.success("Offre réactivée"),
      onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la réactivation")),
    });

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <Button variant="outline" size="sm" onClick={() => navigate({ to: "/jobs/offers" })}>
          <ArrowLeft className="mr-1 h-4 w-4" />
          Retour
        </Button>
        <div className="flex flex-wrap gap-2">
          {isEditing ? (
            <>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setForm(toJobOfferEditForm(offer));
                  setIsEditing(false);
                }}
              >
                <X className="mr-1 h-4 w-4" />
                Annuler
              </Button>
              <Button size="sm" onClick={handleSave} disabled={updateMutation.isPending}>
                <Save className="mr-1 h-4 w-4" />
                Enregistrer
              </Button>
            </>
          ) : (
            <>
              <Button variant="outline" size="sm" onClick={() => setIsEditing(true)}>
                <Pencil className="mr-1 h-4 w-4" />
                Modifier
              </Button>
              {isDraft && (
                <Button size="sm" onClick={handlePublish} disabled={publishMutation.isPending}>
                  <Rocket className="mr-1 h-4 w-4" />
                  Publier
                </Button>
              )}
              {isPublished && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleDisable}
                  disabled={disableMutation.isPending}
                >
                  <Ban className="mr-1 h-4 w-4" />
                  Désactiver
                </Button>
              )}
              {isDisabled && (
                <Button
                  size="sm"
                  onClick={handleReactivate}
                  disabled={reactivateMutation.isPending}
                >
                  <CheckCircle className="mr-1 h-4 w-4" />
                  Réactiver
                </Button>
              )}
              <Button
                variant="outline"
                size="sm"
                className="text-destructive hover:bg-destructive/10"
                onClick={() => setToDelete(true)}
              >
                <Trash2 className="mr-1 h-4 w-4" />
                Supprimer
              </Button>
            </>
          )}
        </div>
      </div>
      {isEditing ? (
        <JobOfferEditContent form={form} onChange={setForm} />
      ) : (
        <JobOfferReadContent offer={offer} applicants={applicants} />
      )}
      <ConfirmDelete
        open={toDelete}
        onOpenChange={setToDelete}
        onConfirm={() =>
          removeMutation.mutate(offer.id, {
            onSuccess: () => {
              toast.success("Offre supprimée");
              navigate({ to: "/jobs/offers" });
            },
            onError: (error) =>
              toast.error(getApiErrorMessage(error, "Erreur lors de la suppression")),
          })
        }
        title={`Supprimer "${offer.title}" ?`}
      />
    </>
  );
}
