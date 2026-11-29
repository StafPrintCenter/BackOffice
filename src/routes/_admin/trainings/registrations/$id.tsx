import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { getApiErrorMessage } from "@/lib/api/error";
import { ConfirmDelete } from "@/components/site";
import {
  useAdminTrainingRegistrationDetail,
  useUpdateAdminTrainingRegistrationStatus,
  useDeleteAdminTrainingRegistration,
} from "@/stores/useTrainingRegistrationsStore";
import type { AdminTrainingRegistrationStatusPayload } from "@/data/trainingRegistrations";
import { SITE } from "@/data/site";
import { TrainingRegistrationDetailHeader } from "@/components/pages/trainings/registrations/DetailHeader";
import { CandidateCard } from "@/components/pages/trainings/registrations/CandidateCard";
import { RegistrationSubmissionCard } from "@/components/pages/trainings/registrations/SubmissionCard";
import { RegistrationReviewHistoryCard } from "@/components/pages/trainings/registrations/ReviewHistoryCard";
import { RegistrationStatusSidebar } from "@/components/pages/trainings/registrations/StatusSidebar";

export const Route = createFileRoute("/_admin/trainings/registrations/$id")({
  head: () => ({
    meta: [
      { title: `Inscription | ${SITE.name}` },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: TrainingRegistrationDetail,
});

function TrainingRegistrationDetail() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const { item: registration, isLoading } = useAdminTrainingRegistrationDetail(id);
  const updateStatus = useUpdateAdminTrainingRegistrationStatus();
  const removeMutation = useDeleteAdminTrainingRegistration();

  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState<AdminTrainingRegistrationStatusPayload | null>(null);
  const [toDelete, setToDelete] = useState(false);

  useEffect(() => {
    if (registration && !form) {
      setForm({ status: registration.status, admin_notes: registration.adminNotes ?? "" });
    }
  }, [registration, form]);

  const handleCancel = () => {
    if (registration) setForm({ status: registration.status, admin_notes: registration.adminNotes ?? "" });
    setIsEditing(false);
  };

  const handleSave = () => {
    if (!form) return;
    updateStatus.mutate(
      { id, payload: form },
      {
        onSuccess: () => {
          toast.success("Statut mis à jour avec succès");
          setIsEditing(false);
        },
        onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la mise à jour")),
      },
    );
  };

  return (
    <>
      <TrainingRegistrationDetailHeader
        hasRegistration={Boolean(registration)}
        isEditing={isEditing}
        onBack={() => navigate({ to: "/trainings/registrations" })}
        onStartEdit={() => setIsEditing(true)}
        onDelete={() => setToDelete(true)}
      />

      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-24 text-muted-foreground gap-2">
          <Loader2 className="h-6 w-6 animate-spin text-primary" />
          <p className="text-sm">Chargement du dossier...</p>
        </div>
      ) : !registration || !form ? (
        <div className="rounded-2xl border bg-card p-12 text-center">
          <p className="text-muted-foreground">Demande d'inscription introuvable.</p>
        </div>
      ) : (
        <div className="max-w-5xl space-y-6">
          <CandidateCard registration={registration} />
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-6">
              <RegistrationSubmissionCard registration={registration} />
              <RegistrationReviewHistoryCard registration={registration} />
            </div>
            <div className="space-y-6">
              <RegistrationStatusSidebar
                registration={registration}
                form={form}
                isEditing={isEditing}
                isPending={updateStatus.isPending}
                onChange={(nextForm) => setForm(nextForm)}
                onStartEdit={() => setIsEditing(true)}
                onSave={handleSave}
                onCancel={handleCancel}
              />
            </div>
          </div>
        </div>
      )}

      <ConfirmDelete
        open={toDelete}
        onOpenChange={setToDelete}
        onConfirm={() => {
          if (!registration) return;
          removeMutation.mutate(registration.id, {
            onSuccess: () => {
              toast.success("Inscription supprimée");
              navigate({ to: "/trainings/registrations" });
            },
            onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la suppression")),
          });
        }}
        title={`Supprimer l'inscription de "${registration?.firstName} ${registration?.lastName}" ?`}
      />
    </>
  );
}
