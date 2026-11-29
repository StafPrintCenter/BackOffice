import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { GraduationCap, ClipboardClock, Wallet, Speech } from "lucide-react";
import { PageHeader, DataTable } from "@/components/site";
import { useAdminTrainingRegistrationsList } from "@/stores/useTrainingRegistrationsStore";
import { type APIAdminTrainingRegistration } from "@/data/trainingRegistrations";
import { trainingRegistrationTableColumns } from "@/components/pages/trainings/registrations/TableColumns";
import { SITE } from "@/data/site";

export const Route = createFileRoute("/_admin/trainings/registrations/")({
  head: () => ({
    meta: [
      { title: `Inscriptions | ${SITE.name}` },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminTrainingRegistrations,
});

function AdminTrainingRegistrations() {
  const navigate = useNavigate();
  const { items, isLoading } = useAdminTrainingRegistrationsList({ perPage: 100 });

  return (
    <>
      <PageHeader
        title="Inscriptions aux formations"
        description="Demandes d'inscription reçues depuis le site public."
        actions={
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={() => navigate({ to: "/trainings/catalogs" })}>
              <GraduationCap className="h-4 w-4" /> Catalogue des formations
            </Button>
            <Button variant="outline" onClick={() => navigate({ to: "/trainings/reviews" })}>
              <ClipboardClock className="h-4 w-4" /> Soumissions en attente
            </Button>
            <Button variant="outline" onClick={() => navigate({ to: "/trainings/sessions" })}>
              <Speech className="h-4 w-4" /> Sessions
            </Button>
            <Button variant="outline" onClick={() => navigate({ to: "/trainings/payments" })}>
              <Wallet className="h-4 w-4" /> Paiements
            </Button>
          </div>
        }
      />

      <DataTable<APIAdminTrainingRegistration>
        data={items}
        isLoading={isLoading}
        searchKeys={["firstName", "lastName", "email", "training"]}
        onView={(r) => navigate({ to: "/trainings/registrations/$id", params: { id: r.id } })}
        columns={trainingRegistrationTableColumns}
      />
    </>
  );
}