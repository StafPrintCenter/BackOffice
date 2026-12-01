import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { getApiErrorMessage } from "@/lib/api/error";
import { ConfirmDelete, PageHeader } from "@/components/site";
import {
  JobOfferFormDialog,
  JobOfferTable,
  emptyJobOfferForm,
  jobOfferSchema,
  type JobOfferFormValues,
} from "@/components/pages/jobs/offers/home";
import { Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  useAdminJobOffersList,
  useCreateAdminJobOffer,
  useDeleteAdminJobOffer,
} from "@/stores/useJobOffersStore";
import type {
  APIAdminJobOffer,
  AdminJobOfferCreatePayload,
  JobEducationLevel,
  JobOfferContractType,
  JobOfferWorkMode,
} from "@/data/jobOffers";
import { SITE } from "@/data/site";

export const Route = createFileRoute("/_admin/jobs/offers/")({
  head: () => ({
    meta: [{ title: `Offres d'emploi | ${SITE.name}` }, { name: "robots", content: "noindex" }],
  }),
  component: AdminJobOffers,
});

function AdminJobOffers() {
  const navigate = useNavigate();
  const { items, isLoading } = useAdminJobOffersList({ perPage: 100 });
  const createMutation = useCreateAdminJobOffer();
  const removeMutation = useDeleteAdminJobOffer();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<JobOfferFormValues>(emptyJobOfferForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [toDelete, setToDelete] = useState<APIAdminJobOffer | null>(null);

  const openCreate = () => {
    setForm(emptyJobOfferForm);
    setErrors({});
    setOpen(true);
  };

  const submit = () => {
    const cleaned: JobOfferFormValues = {
      ...form,
      missions: form.missions.filter((mission) => mission.trim()),
      profile: form.profile.filter((profile) => profile.trim()),
      location: form.workMode === "teletravail" ? undefined : form.location,
    };
    const parsed = jobOfferSchema.safeParse(cleaned);
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      parsed.error.issues.forEach((issue) => {
        nextErrors[String(issue.path[0])] = issue.message;
      });
      setErrors(nextErrors);
      return;
    }

    const value = parsed.data;
    const payload: AdminJobOfferCreatePayload = {
      title: value.title,
      summary: value.summary,
      department: value.department || undefined,
      contract_type: value.contractType as JobOfferContractType,
      work_mode: value.workMode as JobOfferWorkMode,
      location: value.workMode === "teletravail" ? undefined : value.location,
      num_positions: value.numPositions ? Number(value.numPositions) : undefined,
      description: value.description,
      missions: value.missions.length > 0 ? value.missions : undefined,
      profile: value.profile.length > 0 ? value.profile : undefined,
      education_level: value.educationLevel as JobEducationLevel | undefined,
      salary_min: value.salaryMin ? Number(value.salaryMin) : undefined,
      salary_max: value.salaryMax ? Number(value.salaryMax) : undefined,
      published_at: value.publishedAt ? new Date(value.publishedAt).toISOString() : undefined,
      expires_at: new Date(value.expiresAt).toISOString(),
    };
    createMutation.mutate(payload, {
      onSuccess: () => {
        toast.success("Offre créée");
        setOpen(false);
      },
      onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la création")),
    });
  };

  return (
    <>
      <PageHeader
        title="Offres d'emploi"
        description="Postes ouverts publiés sur le site."
        actions={
          <Button variant="outline" onClick={() => navigate({ to: "/jobs/applications" })}>
            <Users className="h-4 w-4" />
            Liste des candidatures
          </Button>
        }
      />
      <JobOfferTable
        items={items}
        isLoading={isLoading}
        onCreate={openCreate}
        onView={(row) => navigate({ to: "/jobs/offers/$id", params: { id: row.id } })}
        onDelete={setToDelete}
      />
      <JobOfferFormDialog
        open={open}
        form={form}
        errors={errors}
        isPending={createMutation.isPending}
        onOpenChange={setOpen}
        onFormChange={setForm}
        onSubmit={submit}
      />
      <ConfirmDelete
        open={!!toDelete}
        onOpenChange={(value) => !value && setToDelete(null)}
        onConfirm={() => {
          if (!toDelete) return;
          removeMutation.mutate(toDelete.id, {
            onSuccess: () => {
              toast.success("Offre supprimée");
              setToDelete(null);
            },
            onError: (error) =>
              toast.error(getApiErrorMessage(error, "Erreur lors de la suppression")),
          });
        }}
        title={`Supprimer "${toDelete?.title}" ?`}
      />
    </>
  );
}
