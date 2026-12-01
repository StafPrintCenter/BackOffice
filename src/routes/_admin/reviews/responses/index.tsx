import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Send, FileText } from "lucide-react";
import { PageHeader } from "@/components/site";
import { ReviewResponseTable } from "@/components/pages/reviews/responses/home";
import { useAdminReviewResponsesList } from "@/stores/useReviewResponsesStore";
import { SITE } from "@/data/site";

export const Route = createFileRoute("/_admin/reviews/responses/")({
  head: () => ({
    meta: [
      { title: `Réponses | ${SITE.name}` },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminReviewResponses,
});

function AdminReviewResponses() {
  const navigate = useNavigate();
  const { items, isLoading } = useAdminReviewResponsesList({ perPage: 100 });

  return (
    <>
      <PageHeader
        title="Réponses"
        description="Consultez les réponses reçues et gérez leur publication."
        actions={
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={() => navigate({ to: "/reviews/forms" })}>
              <FileText className="h-4 w-4" /> Gérer les formulaires
            </Button>
            <Button variant="outline" onClick={() => navigate({ to: "/reviews/invites" })}>
              <Send className="h-4 w-4" /> Inviter un client
            </Button>
          </div>
        }
      />
      <ReviewResponseTable
        items={items}
        isLoading={isLoading}
        onView={(response) => navigate({ to: "/reviews/responses/$id", params: { id: response.id } })}
      />
    </>
  );
}
