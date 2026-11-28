import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { FedaPayExplorerList } from "@/components/pages/payments/FedaPayExplorerList";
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
      onSelect={(customer) =>
        navigate({
          to: "/payments/customers/$id",
          params: { id: String(customer.id) },
        })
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
