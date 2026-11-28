import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { FedaPayExplorerDetail } from "@/components/pages/payments/FedaPayExplorerDetail";
import { SITE } from "@/data/site";

export const Route = createFileRoute("/_admin/payments/transactions/$id")({
  head: () => ({
    meta: [
      { title: `Détail transaction FedaPay | ${SITE.name}` },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: FedaPayTransactionDetail,
});

function FedaPayTransactionDetail() {
  const { id } = Route.useParams();
  const navigate = useNavigate();

  return (
    <FedaPayExplorerDetail
      resource="transactions"
      id={id}
      title="Détail de la transaction"
      onBack={() => navigate({ to: "/payments/transactions" })}
    />
  );
}
