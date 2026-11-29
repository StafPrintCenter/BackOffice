import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ReceiptText } from "lucide-react";
import { FedaPayExplorerList } from "@/components/pages/payments/ExplorerList";
import { Button } from "@/components/ui/button";
import { formatFedaPayDate, type FedaPayCustomerListItem } from "@/data/fedapayPayments";
import { SITE } from "@/data/site";

export const Route = createFileRoute("/_admin/payments/customers/")({
  head: () => ({
    meta: [{ title: `Clients FedaPay | ${SITE.name}` }, { name: "robots", content: "noindex" }],
  }),
  component: FedaPayCustomers,
});

function FedaPayCustomers() {
  const navigate = useNavigate();

  return (
    <FedaPayExplorerList<FedaPayCustomerListItem>
      resource="customers"
      title="Clients FedaPay"
      description="Clients enregistrés auprès de FedaPay."
      actions={
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            onClick={() => navigate({ to: "/payments/transactions" })}
          >
            <ReceiptText className="h-4 w-4" /> Voir les transactions
          </Button>
        </div>
      }
      onSelect={(customer) =>
        navigate({
          to: "/payments/customers/$id",
          params: { id: String(customer.id) },
        })
      }
      searchText={(customer) =>
        [customer.firstname, customer.lastname, customer.email, customer.phoneNumber]
          .filter(Boolean)
          .join(" ")
      }
      columns={[
        {
          key: "id",
          label: "ID",
          render: (customer) => customer.id,
        },
        {
          key: "name",
          label: "Nom",
          render: (customer) =>
            `${customer.firstname ?? ""} ${customer.lastname ?? ""}`.trim() || "-",
        },
        {
          key: "email",
          label: "E-mail",
          render: (customer) => customer.email || "-",
        },
        {
          key: "phoneNumber",
          label: "Téléphone",
          render: (customer) => customer.phoneNumber || "-",
        },
        {
          key: "createdAt",
          label: "Créé le",
          render: (customer) => formatFedaPayDate(customer.createdAt),
        },
      ]}
    />
  );
}
