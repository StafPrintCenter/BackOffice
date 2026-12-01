import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { ArrowLeft, Loader2, Pencil, Save, Trash2, X } from "lucide-react";
import { getApiErrorMessage } from "@/lib/api/error";
import { ConfirmDelete } from "@/components/site";
import { Button } from "@/components/ui/button";
import { ShortLinkAnalytics, ShortLinkContentCard } from "@/components/pages/shortlinks/detail";
import { useAdminCategoriesList } from "@/stores/useCategoriesStore";
import {
  useAdminShortLinkDetail,
  useAdminShortLinkStats,
  useDeleteAdminShortLink,
  useUpdateAdminShortLink,
} from "@/stores/useShortLinksStore";
import { SHORT_LINK_CATEGORIES, type AdminShortLinkPayload } from "@/data/shortlinks";
import { SITE } from "@/data/site";

export const Route = createFileRoute("/_admin/shortlinks/$id")({
  head: () => ({
    meta: [{ title: `Liens courts | ${SITE.name}` }, { name: "robots", content: "noindex" }],
  }),
  component: ShortLinkDetail,
});

function ShortLinkDetail() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const { item: link, isLoading } = useAdminShortLinkDetail(id);
  const { stats } = useAdminShortLinkStats(id);
  const { items: categories } = useAdminCategoriesList({ perPage: 100 });
  const updateMutation = useUpdateAdminShortLink();
  const removeMutation = useDeleteAdminShortLink();
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState<AdminShortLinkPayload | null>(null);
  const [toDelete, setToDelete] = useState(false);
  const [copied, setCopied] = useState(false);

  const startEdit = () => {
    if (!link) return;
    setForm({
      long_url: link.longUrl,
      alias: link.alias,
      category: link.category,
      is_active: link.isActive,
      activate_at: link.activateAt ? link.activateAt.slice(0, 10) : "",
      expires_at: link.expiresAt ? link.expiresAt.slice(0, 10) : "",
    });
    setIsEditing(true);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-24 text-muted-foreground">
        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
        Chargement...
      </div>
    );
  }

  if (!link) {
    return (
      <>
        <div className="mb-6">
          <Button variant="outline" size="sm" onClick={() => navigate({ to: "/shortlinks" })}>
            <ArrowLeft className="mr-1 h-4 w-4" />
            Retour
          </Button>
        </div>
        <p className="text-muted-foreground">Lien introuvable.</p>
      </>
    );
  }

  const matchedCategory = categories.find(
    (category) =>
      category.slug === link.category ||
      category.id === link.category ||
      category.name.toLowerCase() === link.category.toLowerCase(),
  );
  const categoryLabel =
    matchedCategory?.name ??
    SHORT_LINK_CATEGORIES.find((category) => category.value === link.category)?.label ??
    link.category;
  const categoryColorClass = matchedCategory?.colorClass || "bg-slate-100 text-slate-700";
  const contentForm = form ?? {
    long_url: link.longUrl,
    alias: link.alias,
    category: link.category,
    is_active: link.isActive,
    activate_at: link.activateAt ?? "",
    expires_at: link.expiresAt ?? "",
  };

  const handleSave = () => {
    if (!form) return;
    updateMutation.mutate(
      { id: link.id, payload: form },
      {
        onSuccess: () => {
          toast.success("Lien modifié");
          setIsEditing(false);
        },
        onError: (error) =>
          toast.error(getApiErrorMessage(error, "Erreur lors de la modification")),
      },
    );
  };

  const copy = () => {
    navigator.clipboard.writeText(link.shortUrl);
    setCopied(true);
    toast.success("Lien copié");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <Button variant="outline" size="sm" onClick={() => navigate({ to: "/shortlinks" })}>
          <ArrowLeft className="mr-1 h-4 w-4" />
          Retour
        </Button>
        <div className="flex gap-2">
          {isEditing ? (
            <>
              <Button variant="outline" size="sm" onClick={() => setIsEditing(false)}>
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
              <Button variant="outline" size="sm" onClick={startEdit}>
                <Pencil className="mr-1 h-4 w-4" />
                Modifier
              </Button>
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
      <div className="max-w-4xl space-y-6">
        <ShortLinkContentCard
          link={link}
          form={contentForm}
          isEditing={isEditing}
          categoryLabel={categoryLabel}
          categoryColorClass={categoryColorClass}
          copied={copied}
          onChangeForm={setForm}
          onCopy={copy}
        />
        <ShortLinkAnalytics stats={stats} fallbackClicks={link.clicksCount} />
      </div>
      <ConfirmDelete
        open={toDelete}
        onOpenChange={setToDelete}
        onConfirm={() => {
          removeMutation.mutate(link.id, {
            onSuccess: () => {
              toast.success("Lien supprimé");
              navigate({ to: "/shortlinks" });
            },
            onError: (error) =>
              toast.error(getApiErrorMessage(error, "Erreur lors de la suppression")),
          });
        }}
        title={`Supprimer "${link.alias}" ?`}
      />
    </>
  );
}
