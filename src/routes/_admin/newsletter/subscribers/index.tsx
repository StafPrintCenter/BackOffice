import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Megaphone } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ConfirmDelete, PageHeader } from "@/components/site";
import { SubscriberTable } from "@/components/pages/newsletter/subscribers/home";
import { getApiErrorMessage } from "@/lib/api/error";
import { SITE } from "@/data/site";
import { type APIAdminNewsletterSubscriberListItem } from "@/data/newsletterSubscriber";
import { useAdminCategoriesList } from "@/stores/useCategoriesStore";
import {
  useAdminNewsletterSubscribersList,
  useDeleteAdminNewsletterSubscriber,
} from "@/stores/useNewsletterSubscribersStore";

export const Route = createFileRoute("/_admin/newsletter/subscribers/")({
  head: () => ({
    meta: [
      { title: `Abonnés newsletter | ${SITE.name}` },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminNewsletterSubscribers,
});

function AdminNewsletterSubscribers() {
  const navigate = useNavigate();
  const { items, isLoading } = useAdminNewsletterSubscribersList({ perPage: 100 });
  const { items: categories } = useAdminCategoriesList({ perPage: 100, context: "newsletter" });
  const removeMutation = useDeleteAdminNewsletterSubscriber();
  const [toDelete, setToDelete] = useState<APIAdminNewsletterSubscriberListItem | null>(null);

  return (
    <>
      <PageHeader
        title="Abonnés newsletter"
        description="Consultez, bloquez, réactivez ou supprimez les abonnés."
        actions={
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={() => navigate({ to: "/newsletter/campaigns" })}>
              <Megaphone className="h-4 w-4" /> Aller aux campagnes
            </Button>
          </div>
        }
      />
      <SubscriberTable
        items={items}
        isLoading={isLoading}
        categories={categories}
        onView={(subscriber) => navigate({ to: "/newsletter/subscribers/$id", params: { id: subscriber.id } })}
        onDelete={setToDelete}
      />
      <ConfirmDelete
        open={!!toDelete}
        onOpenChange={(open) => !open && setToDelete(null)}
        onConfirm={() => {
          if (!toDelete) return;
          removeMutation.mutate(toDelete.id, {
            onSuccess: () => {
              toast.success("Abonné supprimé");
              setToDelete(null);
            },
            onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la suppression")),
          });
        }}
        title={`Supprimer l'abonné "${toDelete?.email}" ?`}
      />
    </>
  );
}
