import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Briefcase } from "lucide-react";
import { PageHeader, DataTable } from "@/components/site";
import { useAdminJobApplicationsList } from "@/stores/useJobApplicationsStore";
import type { APIAdminJobApplication } from "@/data/jobApplications";
import { JOB_APPLICATION_STATUS_LABELS, getJobApplicationStatusBadge } from "@/data/jobApplications";
import { useAdminJobOffersList } from "@/stores/useJobOffersStore";
import { SITE } from "@/data/site";

export const Route = createFileRoute("/_admin/jobs/applications/")({
  head: () => ({
    meta: [
      { title: `Candidatures | ${SITE.name}` },
      { name: "robots", content: "noindex" },
    ],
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
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={() => navigate({ to: "/jobs/offers" })}>
              <Briefcase className="h-4 w-4" /> Offres d'emploi
            </Button>
          </div>
        }
      />

      <DataTable<APIAdminJobApplication>
        data={items}
        isLoading={isLoading}
        searchKeys={["firstName", "lastName", "email", "jobOffer"]}
        filterOptions={{
          job_offer_id: jobOffers.map((offer) => ({
            value: offer.id,
            label: offer.title,
          })),
        }}
        onView={(r) => navigate({ to: "/jobs/applications/$id", params: { id: r.id } })}
        columns={[
          {
            key: "jobOffer",
            label: "Offre",
            render: (r) => <span className="text-xs font-medium">{r.jobOffer}</span>,
          },
          {
            key: "firstName",
            label: "Candidat",
            render: (r) => <span className="text-xs font-medium">{r.firstName} {r.lastName}</span>,
          },
          {
            key: "contact",
            label: "Contacts",
            render: (r) => (
              <div>
                <div className="font-medium">{r.email}</div>
                <div className="text-xs text-muted-foreground">{r.phone}</div>
              </div>
            ),
          },
          {
            key: "educationLevel",
            label: "Niveau",
            render: (r) => <span className="text-xs">{r.educationLevel}</span>,
          },
          {
            key: "createdAt",
            label: "Reçue le",
            render: (r) => (
              <span className="text-xs text-muted-foreground">
                {new Date(r.createdAt).toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "short" })}
              </span>
            ),
          },
          {
            key: "status",
            label: "Statut",
            render: (r) => (
              <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${getJobApplicationStatusBadge(r.status)}`}>
                {JOB_APPLICATION_STATUS_LABELS[r.status]}
              </span>
            ),
          },
        ]}
      />
    </>
  );
}