import { ArrowLeft, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useFedaPayExplorerDetail } from "@/stores/useFedaPayExplorerStore";
import type { FedaPayResource } from "@/data/fedapayPayments";
import { getApiErrorMessage } from "@/lib/api/error";

type Props = {
  resource: FedaPayResource;
  id: string;
  title: string;
  onBack: () => void;
};

function formatLabel(key: string): string {
  return key
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/[_-]/g, " ")
    .replace(/^./, (letter) => letter.toLocaleUpperCase());
}

function formatValue(value: unknown): string {
  if (value === null || value === undefined || value === "") return "-";
  if (typeof value === "boolean") return value ? "Oui" : "Non";
  if (typeof value === "object") return JSON.stringify(value, null, 2);
  return String(value);
}

export function FedaPayExplorerDetail({ resource, id, title, onBack }: Props) {
  const { detail, isLoading, isError, error } = useFedaPayExplorerDetail(resource, id);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-24 text-muted-foreground">
        <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Chargement...
      </div>
    );
  }

  if (isError || !detail) {
    return (
      <>
        <div className="mb-6">
          <Button variant="outline" size="sm" onClick={onBack}>
            <ArrowLeft className="mr-1 h-4 w-4" /> Retour
          </Button>
        </div>
        <div className="rounded-xl border p-8 text-center text-muted-foreground">
          {isError
            ? getApiErrorMessage(error, "Impossible de charger le détail.")
            : "Élément introuvable."}
        </div>
      </>
    );
  }

  return (
    <>
      <div className="mb-6 flex items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold">{title}</h1>
          <p className="mt-1 text-sm text-muted-foreground">Identifiant FedaPay : {id}</p>
        </div>
        <Button variant="outline" size="sm" onClick={onBack}>
          <ArrowLeft className="mr-1 h-4 w-4" /> Retour
        </Button>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {Object.entries(detail).map(([key, value]) => (
          <section key={key} className="min-w-0 rounded-xl border bg-card p-4">
            <h2 className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {formatLabel(key)}
            </h2>
            <pre className="whitespace-pre-wrap wrap-break-word font-sans text-sm">
              {formatValue(value)}
            </pre>
          </section>
        ))}
      </div>
    </>
  );
}
