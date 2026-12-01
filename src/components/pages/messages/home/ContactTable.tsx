import { DataTable } from "@/components/site";
import {
  type APIAdminContactListItem,
  CONTACT_STATUS_BADGES,
  CONTACT_STATUS_LABELS,
} from "@/data/contact";

export function ContactTable({
  items,
  isLoading,
  onView,
}: {
  items: APIAdminContactListItem[];
  isLoading: boolean;
  onView: (contact: APIAdminContactListItem) => void;
}) {
  return (
    <DataTable<APIAdminContactListItem>
      data={items}
      isLoading={isLoading}
      searchKeys={["name", "email", "ticketNumber", "service"]}
      onView={onView}
      columns={[
        {
          key: "ticketNumber",
          label: "Ticket",
          render: (contact) => <span className="font-mono text-xs font-medium text-primary">{contact.ticketNumber}</span>,
        },
        {
          key: "name",
          label: "Expéditeur",
          render: (contact) => (
            <div>
              <div className="font-medium text-foreground">{contact.name}</div>
              <div className="text-xs text-muted-foreground">{contact.email}</div>
            </div>
          ),
        },
        {
          key: "service",
          label: "Service",
          render: (contact) => <span className="text-xs font-medium">{contact.customService || contact.service}</span>,
        },
        {
          key: "createdAt",
          label: "Reçu le",
          render: (contact) => (
            <span className="text-xs text-muted-foreground">
              {new Date(contact.createdAt.replace("Z", "")).toLocaleString("fr-FR", {
                dateStyle: "short",
                timeStyle: "short",
              })}
            </span>
          ),
        },
        {
          key: "status",
          label: "Statut",
          render: (contact) => (
            <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${CONTACT_STATUS_BADGES[contact.status]}`}>
              {CONTACT_STATUS_LABELS[contact.status]}
            </span>
          ),
        },
      ]}
    />
  );
}
