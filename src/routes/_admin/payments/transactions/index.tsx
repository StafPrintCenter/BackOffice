import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Users } from "lucide-react";
import { FedaPayExplorerList } from "@/components/pages/payments/ExplorerList";
import { Button } from "@/components/ui/button";
import {
  formatFedaPayAmount,
  formatFedaPayDate,
  type FedaPayTransactionListItem,
} from "@/data/fedapayPayments";
import { SITE } from "@/data/site";

export const Route = createFileRoute("/_admin/payments/transactions/")({
  head: () => ({
    meta: [
      { title: `Transactions FedaPay | ${SITE.name}` },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: FedaPayTransactions,
});

function FedaPayTransactions() {
  const navigate = useNavigate();

  return (
    <FedaPayExplorerList<FedaPayTransactionListItem>
      resource="transactions"
      title="Transactions FedaPay"
      description="Transactions traitées par FedaPay et leur correspondance locale."
      actions={
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={() => navigate({ to: "/payments/customers" })}>
            <Users className="h-4 w-4" /> Voir les clients
          </Button>
        </div>
      }
      onSelect={(transaction) =>
        navigate({
          to: "/payments/transactions/$id",
          params: { id: String(transaction.id) },
        })
      }
      searchText={(transaction) =>
        [
          transaction.reference,
          transaction.description,
          transaction.status,
          transaction.customerId,
        ].join(" ")
      }
      columns={[
        {
          key: "reference",
          label: "Référence",
          render: (transaction) => transaction.reference || String(transaction.id),
        },
        {
          key: "description",
          label: "Description",
          render: (transaction) => transaction.description || "-",
        },
        {
          key: "amount",
          label: "Montant",
          render: (transaction) => (
            <span className="whitespace-nowrap font-semibold">
              {formatFedaPayAmount(transaction.amount)}
            </span>
          ),
        },
        {
          key: "status",
          label: "Statut FedaPay",
          render: (transaction) => (
            <span className="rounded-full border px-2 py-1 text-xs">{transaction.status}</span>
          ),
        },
        {
          key: "customerId",
          label: "Client",
          render: (transaction) => transaction.customerId ?? "-",
        },
        {
          key: "createdAt",
          label: "Date",
          render: (transaction) => formatFedaPayDate(transaction.createdAt),
        },
        {
          key: "local",
          label: "Statut local",
          render: (transaction) => transaction.local?.status ?? "Non associé",
        },
      ]}
    />
  );
}
