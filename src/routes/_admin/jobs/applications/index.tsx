import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Briefcase } from "lucide-react";
import { PageHeader } from "@/components/site";
import { Button } from "@/components/ui/button";
import { JobApplicationTable } from "@/components/pages/jobs/applications/home";
import { useAdminJobApplicationsList } from "@/stores/useJobApplicationsStore";
import { useAdminJobOffersList } from "@/stores/useJobOffersStore";
import { SITE } from "@/data/site";

export const Route = createFileRoute("/_admin/jobs/applications/")({
  head: () => ({
    meta: [{ title: `Candidatures | ${SITE.name}` }, { name: "robots", content: "noindex" }],
  }),
  component: AdminJobApplications,
});

function AdminJobApplications() {
  const navigate = useNavigate();
  const { items, isLoading } = useAdminJobApplicationsList({ perPage: 100 });
  const { items: jobOffers } = useAdminJobOffersList({ perPage: 100 });

  return (
    <>
      <PageHeader
        title="Candidatures"
        description="Candidatures reçues pour les offres d'emploi."
        actions={
          <Button variant="outline" onClick={() => navigate({ to: "/jobs/offers" })}>
            <Briefcase className="h-4 w-4" />
            Offres d'emploi
          </Button>
        }
      />
      <JobApplicationTable
        items={items}
        jobOffers={jobOffers}
        isLoading={isLoading}
        onView={(row) => navigate({ to: "/jobs/applications/$id", params: { id: row.id } })}
      />
    </>
  );
}
