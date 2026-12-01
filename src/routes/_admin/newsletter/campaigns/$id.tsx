import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { ArrowLeft, Loader2 } from "lucide-react";
import { ConfirmDelete } from "@/components/site";
import { Button } from "@/components/ui/button";
import {
  CampaignContentCard,
  CampaignDetailHeader,
  ScheduleCampaignDialog,
} from "@/components/pages/newsletter/campaigns/detail";
import { getApiErrorMessage } from "@/lib/api/error";
import { SITE } from "@/data/site";
import type { AdminNewsletterCampaignPayload } from "@/data/newsletterCampaigns";
import {
  useAdminNewsletterCampaignDetail,
  useCancelScheduleAdminNewsletterCampaign,
  useDeleteAdminNewsletterCampaign,
  useScheduleAdminNewsletterCampaign,
  useSendAdminNewsletterCampaign,
  useUpdateAdminNewsletterCampaign,
} from "@/stores/useNewsletterCampaignsStore";
import { useAdminCategoriesList } from "@/stores/useCategoriesStore";

export const Route = createFileRoute("/_admin/newsletter/campaigns/$id")({
  head: () => ({
    meta: [
      { title: `Campagne | ${SITE.name}` },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: CampaignDetail,
});

function CampaignDetail() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const { item: campaign, isLoading } = useAdminNewsletterCampaignDetail(id);
  const { items: categories } = useAdminCategoriesList({ perPage: 100, context: "newsletter" });
  const updateMutation = useUpdateAdminNewsletterCampaign();
  const removeMutation = useDeleteAdminNewsletterCampaign();
  const scheduleMutation = useScheduleAdminNewsletterCampaign();
  const cancelScheduleMutation = useCancelScheduleAdminNewsletterCampaign();
  const sendMutation = useSendAdminNewsletterCampaign();
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState<AdminNewsletterCampaignPayload | null>(null);
  const [toDelete, setToDelete] = useState(false);
  const [scheduleDialogOpen, setScheduleDialogOpen] = useState(false);
  const [scheduledAt, setScheduledAt] = useState("");

  useEffect(() => {
    if (campaign && !form) {
      setForm({
        subject: campaign.subject,
        body: campaign.body,
        category_id: categories.find((category) => category.name.toLowerCase() === campaign.category?.toLowerCase())?.id ?? "",
        sources: campaign.sources ?? [],
      });
    }
  }, [campaign, form, categories]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-24 text-muted-foreground">
        <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Chargement...
      </div>
    );
  }

  if (!campaign || !form) {
    return (
      <>
        <div className="mb-6">
          <Button variant="outline" size="sm" onClick={() => navigate({ to: "/newsletter/campaigns" })}>
            <ArrowLeft className="mr-1 h-4 w-4" /> Retour
          </Button>
        </div>
        <p className="text-muted-foreground">Campagne introuvable.</p>
      </>
    );
  }

  const isSent = campaign.status === "sent";
  const isScheduled = campaign.status === "scheduled";

  const handleSave = () => {
    if (campaign.sources?.length && !form.sources?.length) {
      toast.error("Au moins une source doit rester sélectionnée pour modifier le ciblage.");
      return;
    }
    updateMutation.mutate({
      id: campaign.id,
      payload: { ...form, sources: form.sources?.length ? form.sources : undefined },
    }, {
      onSuccess: () => {
        toast.success("Campagne modifiée");
        setIsEditing(false);
      },
      onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la modification")),
    });
  };

  const handleCancel = () => {
    setForm({
      subject: campaign.subject,
      body: campaign.body,
      category_id: categories.find((category) => category.name.toLowerCase() === campaign.category?.toLowerCase())?.id ?? "",
      sources: campaign.sources ?? [],
    });
    setIsEditing(false);
  };

  const submitSchedule = () => {
    if (!scheduledAt) return;
    scheduleMutation.mutate(
      { id: campaign.id, payload: { scheduled_at: new Date(scheduledAt).toISOString() } },
      {
        onSuccess: () => {
          toast.success("Campagne programmée");
          setScheduleDialogOpen(false);
        },
        onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la programmation")),
      },
    );
  };

  const handleCancelSchedule = () => {
    cancelScheduleMutation.mutate(campaign.id, {
      onSuccess: () => toast.success("Programmation annulée"),
      onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de l'annulation")),
    });
  };

  const handleSend = () => {
    sendMutation.mutate(campaign.id, {
      onSuccess: () => toast.success("Campagne envoyée"),
      onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de l'envoi")),
    });
  };

  return (
    <>
      <CampaignDetailHeader
        isEditing={isEditing}
        isSent={isSent}
        isScheduled={isScheduled}
        isPending={updateMutation.isPending}
        isCancelSchedulePending={cancelScheduleMutation.isPending}
        isSendPending={sendMutation.isPending}
        onBack={() => navigate({ to: "/newsletter/campaigns" })}
        onEdit={() => setIsEditing(true)}
        onCancel={handleCancel}
        onSave={handleSave}
        onSchedule={() => {
          setScheduledAt("");
          setScheduleDialogOpen(true);
        }}
        onCancelSchedule={handleCancelSchedule}
        onSend={handleSend}
        onDelete={() => setToDelete(true)}
      />
      <CampaignContentCard
        campaign={campaign}
        categories={categories}
        isEditing={isEditing}
        form={form}
        onChangeForm={setForm}
      />
      <ScheduleCampaignDialog
        open={scheduleDialogOpen}
        scheduledAt={scheduledAt}
        isPending={scheduleMutation.isPending}
        onOpenChange={setScheduleDialogOpen}
        onScheduledAtChange={setScheduledAt}
        onSubmit={submitSchedule}
      />
      {!isSent && (
        <ConfirmDelete
          open={toDelete}
          onOpenChange={setToDelete}
          onConfirm={() => removeMutation.mutate(campaign.id, {
            onSuccess: () => {
              toast.success("Campagne supprimée");
              navigate({ to: "/newsletter/campaigns" });
            },
            onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la suppression")),
          })}
          title={`Supprimer la campagne "${campaign.subject}" ?`}
        />
      )}
    </>
  );
}
