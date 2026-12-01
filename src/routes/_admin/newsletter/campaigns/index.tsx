import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Users } from "lucide-react";
import { ConfirmDelete, PageHeader } from "@/components/site";
import { Button } from "@/components/ui/button";
import {
  CampaignTable,
  CreateCampaignDialog,
  emptyNewsletterCampaignForm,
  newsletterCampaignSchema,
  type NewsletterCampaignFormValues,
} from "@/components/pages/newsletter/campaigns/home";
import { getApiErrorMessage } from "@/lib/api/error";
import { SITE } from "@/data/site";
import { type APIAdminNewsletterCampaignListItem, type AdminNewsletterCampaignPayload } from "@/data/newsletterCampaigns";
import { useAdminCategoriesList } from "@/stores/useCategoriesStore";
import {
  useAdminNewsletterCampaignsList,
  useCreateAdminNewsletterCampaign,
  useDeleteAdminNewsletterCampaign,
} from "@/stores/useNewsletterCampaignsStore";

export const Route = createFileRoute("/_admin/newsletter/campaigns/")({
  head: () => ({
    meta: [
      { title: `Campagnes newsletter | ${SITE.name}` },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminNewsletterCampaigns,
});

function AdminNewsletterCampaigns() {
  const navigate = useNavigate();
  const { items, isLoading } = useAdminNewsletterCampaignsList({ perPage: 100 });
  const { items: categories } = useAdminCategoriesList({ perPage: 100, context: "newsletter" });
  const createMutation = useCreateAdminNewsletterCampaign();
  const removeMutation = useDeleteAdminNewsletterCampaign();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [form, setForm] = useState<NewsletterCampaignFormValues>(emptyNewsletterCampaignForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [toDelete, setToDelete] = useState<APIAdminNewsletterCampaignListItem | null>(null);

  const openCreate = () => {
    setForm(emptyNewsletterCampaignForm);
    setErrors({});
    setDialogOpen(true);
  };

  const submit = () => {
    const parsed = newsletterCampaignSchema.safeParse(form);
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      parsed.error.issues.forEach((issue) => { nextErrors[String(issue.path[0])] = issue.message; });
      setErrors(nextErrors);
      return;
    }

    const payload: AdminNewsletterCampaignPayload = {
      ...parsed.data,
      sources: parsed.data.sources?.length ? parsed.data.sources : undefined,
    };
    createMutation.mutate(payload, {
      onSuccess: () => {
        toast.success("Campagne créée en brouillon");
        setDialogOpen(false);
      },
      onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la création")),
    });
  };

  return (
    <>
      <PageHeader
        title="Campagnes newsletter"
        description="Créez, programmez et envoyez vos campagnes d'emailing."
        actions={
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={() => navigate({ to: "/newsletter/subscribers" })}>
              <Users className="h-4 w-4" /> Voir les abonnés
            </Button>
          </div>
        }
      />
      <CampaignTable
        items={items}
        isLoading={isLoading}
        categories={categories}
        onCreate={openCreate}
        onView={(campaign) => navigate({ to: "/newsletter/campaigns/$id", params: { id: campaign.id } })}
        onDelete={setToDelete}
      />
      <CreateCampaignDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        form={form}
        errors={errors}
        categories={categories}
        isPending={createMutation.isPending}
        onChange={setForm}
        onSubmit={submit}
      />
      <ConfirmDelete
        open={!!toDelete}
        onOpenChange={(open) => !open && setToDelete(null)}
        onConfirm={() => {
          if (!toDelete) return;
          removeMutation.mutate(toDelete.id, {
            onSuccess: () => {
              toast.success("Campagne supprimée");
              setToDelete(null);
            },
            onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la suppression")),
          });
        }}
        title={`Supprimer la campagne "${toDelete?.subject}" ?`}
      />
    </>
  );
}
