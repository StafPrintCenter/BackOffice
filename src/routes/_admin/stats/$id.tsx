import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { getApiErrorMessage } from "@/lib/api/error";
import { ArrowLeft, Loader2 } from "lucide-react";
import { ConfirmDelete } from "@/components/site";
import { AdminDetailActions } from "@/components/site/AdminDetailActions";
import { Button } from "@/components/ui/button";
import { useAdminStatDetail, useUpdateAdminStat, useDeleteAdminStat } from "@/stores/useStatsStore";
import { STAT_KEYS, type AdminStatPayload } from "@/data/stats";
import { SITE } from "@/data/site";
import { StatContentCards } from "@/components/pages/stats/detail";

export const Route = createFileRoute("/_admin/stats/$id")({
  head: () => ({
    meta: [
      { title: `Statistique | ${SITE.name}` },
      { name: "robots", content: "noindex" }]
  }),
  component: StatDetail,
});

function StatDetail() {
  const { id } = Route.useParams();
  const navigate = useNavigate();

  const { item: stat, isLoading } = useAdminStatDetail(id);
  const updateMutation = useUpdateAdminStat();
  const removeMutation = useDeleteAdminStat();

  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState<AdminStatPayload | null>(null);
  const [toDelete, setToDelete] = useState(false);

  useEffect(() => {
    if (stat && !form) {
      setForm({
        key: stat.key,
        value: stat.value,
        suffix: stat.suffix,
        label: stat.label,
      });
    }
  }, [stat, form]);

  if (isLoading) {
    return (
      <>
        <div className="flex items-center justify-center py-24 text-muted-foreground">
          <Loader2 className="h-5 w-5 animate-spin mr-2" /> Chargement...
        </div>
      </>
    );
  }

  if (!stat || !form) {
    return (
      <>
        <div className="mb-6">
          <Button variant="outline" size="sm" onClick={() => navigate({ to: "/stats" })}>
            <ArrowLeft className="h-4 w-4 mr-1" /> Retour
          </Button>
        </div>
        <div className="rounded-xl border p-8 text-center text-muted-foreground">
          Statistique introuvable.
        </div>
      </>
    );
  }

  const handleSave = () => {
    updateMutation.mutate({ id: stat.id, payload: form }, {
      onSuccess: () => { toast.success("Statistique modifiée"); setIsEditing(false); },
      onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la modification")),
    });
  };

  const handleCancel = () => {
    setForm({
      key: stat.key,
      value: stat.value,
      suffix: stat.suffix,
      label: stat.label,
    });
    setIsEditing(false);
  };

  const currentKeyLabel = STAT_KEYS.find((k) => k.value === (isEditing ? form.key : stat.key))?.label || (isEditing ? form.key : stat.key);

  return (
    <>
      {/* Barre d'action supérieure */}
      <AdminDetailActions
        isEditing={isEditing}
        isPending={updateMutation.isPending}
        backLabel="Retour"
        onBack={() => navigate({ to: "/stats" })}
        onCancel={handleCancel}
        onSave={handleSave}
        onStartEdit={() => setIsEditing(true)}
        onDelete={() => setToDelete(true)}
      />

      <StatContentCards
        stat={stat}
        form={form}
        isEditing={isEditing}
        currentKeyLabel={currentKeyLabel}
        onChangeForm={setForm}
      />

      <ConfirmDelete
        open={toDelete}
        onOpenChange={setToDelete}
        onConfirm={() => {
          removeMutation.mutate(stat.id, {
            onSuccess: () => {
              toast.success("Statistique supprimée");
              navigate({ to: "/stats" });
            },
            onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la suppression")),
          });
        }}
        title={`Supprimer "${stat.label}" ?`}
      />
    </>
  );
}