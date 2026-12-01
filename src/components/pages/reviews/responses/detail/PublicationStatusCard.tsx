import { AlertTriangle } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { ReviewPublicationStatus } from "@/data/reviewResponses";
import { REVIEW_PUBLICATION_STATUS_LABELS } from "@/data/reviewResponses";

const ALL_STATUSES: ReviewPublicationStatus[] = ["pending", "approved", "rejected", "hidden", "featured"];
const REQUIRES_PUBLICATION_CONSENT = new Set(["approved", "featured"]);

export function PublicationStatusCard({
  status,
  allowPublication,
  isPending,
  onChange,
}: {
  status: ReviewPublicationStatus;
  allowPublication: boolean;
  isPending: boolean;
  onChange: (status: ReviewPublicationStatus) => void;
}) {
  return (
    <section className="space-y-4 rounded-2xl border bg-card p-6">
      <div className="border-b pb-3 font-display font-semibold">Statut de publication</div>
      <div className="space-y-3">
        <Label className="text-xs text-muted-foreground">Sélectionnez le statut</Label>
        <Select value={status} onValueChange={(value) => onChange(value as ReviewPublicationStatus)} disabled={isPending}>
          <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
          <SelectContent>
            {ALL_STATUSES.map((value) => (
              <SelectItem key={value} value={value} disabled={REQUIRES_PUBLICATION_CONSENT.has(value) && !allowPublication}>
                {REVIEW_PUBLICATION_STATUS_LABELS[value]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {!allowPublication && (
          <div className="flex items-start gap-2 rounded-xl border border-amber-500/20 bg-amber-500/10 p-3 text-xs text-amber-700 dark:text-amber-400">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>Le client n'a pas autorisé la publication. Les statuts <b>"Approuvé"</b> et <b>"Mise en avant"</b> sont désactivés.</span>
          </div>
        )}
      </div>
    </section>
  );
}
