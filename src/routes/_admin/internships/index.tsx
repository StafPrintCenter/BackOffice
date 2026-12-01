import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { PageHeader } from "@/components/site";
import { InternshipRequestTable } from "@/components/pages/internships/home";
import { useAdminInternshipRequestsList } from "@/stores/useInternshipRequestsStore";
import { SITE } from "@/data/site";

export const Route = createFileRoute("/_admin/internships/")({
  head: () => ({
    meta: [{ title: `Demandes de stage | ${SITE.name}` }, { name: "robots", content: "noindex" }],
  }),
  component: AdminInternshipRequests,
});

function AdminInternshipRequests() {
  const navigate = useNavigate();
  const { items, isLoading } = useAdminInternshipRequestsList({ perPage: 100 });

  return (
    <>
      <PageHeader title="Demandes de stage" description="Candidatures reçues pour des stages." />
      <InternshipRequestTable
        items={items}
        isLoading={isLoading}
        onView={(row) => navigate({ to: "/internships/$id", params: { id: row.id } })}
      />
    </>
  );
}
