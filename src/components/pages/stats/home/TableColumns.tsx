import type { Column } from "@/components/site/DataTable";
import type { APIAdminStat } from "@/data/stats";

export const statTableColumns: Column<APIAdminStat>[] = [
  {
    key: "key",
    label: "Clé",
    render: (stat) => <code className="font-mono text-xs font-medium text-primary">{stat.key}</code>,
  },
  { key: "label", label: "Libellé", render: (stat) => <div className="font-medium">{stat.label}</div> },
  {
    key: "value",
    label: "Valeur",
    render: (stat) => (
      <span className="font-display text-lg font-bold text-primary">
        {stat.value}{stat.suffix}
      </span>
    ),
  },
];
