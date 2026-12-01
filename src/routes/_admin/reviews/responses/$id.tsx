import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { ArrowLeft, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  PublicationStatusCard,
  ResponseAnswersCard,
  ResponseHeaderCard,
} from "@/components/pages/reviews/responses/detail";
import { type ReviewPublicationStatus } from "@/data/reviewResponses";
import { SITE } from "@/data/site";
import { getApiErrorMessage } from "@/lib/api/error";
import { useAdminReviewFormDetail } from "@/stores/useReviewFormsStore";
import {
  useAdminReviewResponseDetail,
  useUpdateAdminReviewResponsePublication,
} from "@/stores/useReviewResponsesStore";

export const Route = createFileRoute("/_admin/reviews/responses/$id")({
  head: () => ({
    meta: [
      { title: `Réponse | ${SITE.name}` },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ResponseDetail,
});

function ResponseDetail() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const { item: response, isLoading } = useAdminReviewResponseDetail(id);
  const { item: reviewForm } = useAdminReviewFormDetail(response?.reviewFormId);
  const updateMutation = useUpdateAdminReviewResponsePublication();

  const handleStatusChange = (status: ReviewPublicationStatus) => {
    if (!response) return;
    updateMutation.mutate(
      { id: response.id, payload: { publication_status: status } },
      {
        onSuccess: () => toast.success("Statut de publication mis à jour"),
        onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la mise à jour")),
      },
    );
  };

  return (
    <>
      <div className="mb-6">
        <Button variant="outline" size="sm" onClick={() => navigate({ to: "/reviews/responses" })}>
          <ArrowLeft className="mr-1 h-4 w-4" /> Retour
        </Button>
      </div>
      {isLoading ? (
        <div className="flex items-center justify-center py-24 text-muted-foreground">
          <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Chargement...
        </div>
      ) : !response ? (
        <p className="text-muted-foreground">Réponse introuvable.</p>
      ) : (
        <div className="max-w-5xl space-y-6">
          <ResponseHeaderCard response={response} />
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="space-y-6 lg:col-span-2">
              <ResponseAnswersCard response={response} questions={reviewForm?.questions ?? []} />
            </div>
            <PublicationStatusCard
              status={response.publicationStatus}
              allowPublication={response.allowPublication}
              isPending={updateMutation.isPending}
              onChange={handleStatusChange}
            />
          </div>
        </div>
      )}
    </>
  );
}
