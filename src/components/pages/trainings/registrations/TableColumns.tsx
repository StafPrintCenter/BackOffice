import { getStatusBadge, getStatusLabel } from "@/data/trainingRegistrations";
import type { APIAdminTrainingRegistration } from "@/data/trainingRegistrations";
import type { Column } from "@/components/site/DataTable";

export const trainingRegistrationTableColumns: Column<APIAdminTrainingRegistration>[] = [
  {
    key: "training",
    label: "Formation",
    render: (registration) => (
      <span className="text-xs font-semibold">{registration.training}</span>
    ),
  },
  {
    key: "firstName",
    label: "Candidat",
    render: (registration) => (
      <div>
        <div className="font-medium text-foreground">
          {registration.firstName} {registration.lastName}
        </div>
        <div className="text-xs text-muted-foreground">{registration.email}</div>
      </div>
    ),
  },
  {
    key: "schedulePreference",
    label: "Créneau souhaité",
    render: (registration) => (
      <span className="text-xs text-muted-foreground">
        {registration.schedulePreference || "-"}
      </span>
    ),
  },
  {
    key: "createdAt",
    label: "Reçu le",
    render: (registration) => (
      <span className="text-xs text-muted-foreground">
        {new Date(registration.createdAt.replace("Z", "")).toLocaleString("fr-FR", {
          dateStyle: "short",
          timeStyle: "short",
        })}
      </span>
    ),
  },
  {
    key: "status",
    label: "Statut",
    render: (registration) => (
      <span
        className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${getStatusBadge(registration.status)}`}
      >
        {getStatusLabel(registration.status)}
      </span>
    ),
  },
];
