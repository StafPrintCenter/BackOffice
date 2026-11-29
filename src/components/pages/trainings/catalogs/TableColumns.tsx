import type { Column } from "@/components/site/DataTable";
import type { APIAdminCategory } from "@/data/categories";
import {
  getTrainingLevelBadgeClass,
  getTrainingStatusBadgeClass,
  getTrainingStatusLabel,
  type APIAdminTrainingListItem,
} from "@/data/trainings";

export function getTrainingTableColumns(themes: APIAdminCategory[]): Column<APIAdminTrainingListItem>[] {
  return [
    { key: "title", label: "Titre", render: (training) => <div className="font-medium">{training.title}</div> },
    {
      key: "theme",
      label: "Thème",
      render: (training) => {
        const theme = themes.find(
          (item) =>
            item.id === training.themeId ||
            item.name.toLowerCase() ===
              (typeof training.theme === "string" ? training.theme.toLowerCase() : ""),
        );
        return (
          <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${theme?.colorClass || "bg-slate-100 text-slate-700"}`}>
            {typeof training.theme === "string" ? training.theme : theme?.name || "Sans thème"}
          </span>
        );
      },
    },
    {
      key: "coverColor",
      label: "Couleur",
      render: (training) => training.coverColor ? (
        <div className="flex items-center gap-1.5">
          <span className="h-3.5 w-3.5 rounded-full border shadow-sm shrink-0" style={{ backgroundColor: training.coverColor }} />
          <span className="font-mono text-xs uppercase text-muted-foreground">{training.coverColor}</span>
        </div>
      ) : <span className="text-xs text-muted-foreground">-</span>,
    },
    {
      key: "level",
      label: "Niveau",
      render: (training) => (
        <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors ${getTrainingLevelBadgeClass(training.level)}`}>
          {training.level}
        </span>
      ),
    },
    {
      key: "status",
      label: "Statut",
      render: (training) => (
        <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${getTrainingStatusBadgeClass(training.status)}`}>
          {getTrainingStatusLabel(training.status)}
        </span>
      ),
    },
    { key: "duration", label: "Durée" },
    { key: "price", label: "Prix", render: (training) => <span className="font-semibold">{training.price.toLocaleString()} FCFA</span> },
    {
      key: "max_seats",
      label: "Places dispos",
      render: (training) => <span className="text-sm">{training.maxSeats && training.maxSeats > 0 ? `${training.seatsRemaining}/${training.maxSeats} places` : "Illimité"}</span>,
    },
    {
      key: "period",
      label: "Période",
      render: (training) => (
        <span className="text-xs text-muted-foreground">
          {training.startDate ? new Date(training.startDate).toLocaleDateString("fr-FR") : "-"}{" → "}
          {training.endDate ? new Date(training.endDate).toLocaleDateString("fr-FR") : "-"}
        </span>
      ),
    },
  ];
}
