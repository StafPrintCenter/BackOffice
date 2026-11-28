import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { FedaPayExplorerDetail } from "@/components/pages/payments/FedaPayExplorerDetail";
import { SITE } from "@/data/site";

export const Route = createFileRoute("/_admin/payments/customers/$id")({
  head: () => ({
    meta: [
      { title: `Détail client FedaPay | ${SITE.name}` },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: FedaPayCustomerDetail,
});

function FedaPayCustomerDetail() {
  const { id } = Route.useParams();
  const navigate = useNavigate();

  return (
    <FedaPayExplorerDetail
      resource="customers"
      id={id}
      title="Détail du client"
      onBack={() => navigate({ to: "/payments/customers" })}
    />
  );
}
