import type { ReactNode } from "react";
import { Calendar, CheckCircle2, Clock, MessageSquare, XCircle } from "lucide-react";
import { Label } from "@/components/ui/label";
import type { useAdminTrainingRegistrationDetail } from "@/stores/useTrainingRegistrationsStore";

type Registration = NonNullable<ReturnType<typeof useAdminTrainingRegistrationDetail>["item"]>;

export function RegistrationSubmissionCard({ registration }: { registration: Registration }) {
  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm space-y-5">
      <div className="flex items-center gap-2 font-display text-base font-semibold border-b pb-3 text-foreground">
        <MessageSquare className="h-4 w-4 text-primary" /> Informations transmises
      </div>
      <div className="grid gap-3 text-xs sm:grid-cols-2">
        <InfoTile icon={<Calendar className="h-4 w-4 text-primary shrink-0" />} label="Créneau souhaité" value={registration.schedulePreference || "Non spécifié"} />
        <InfoTile icon={<Clock className="h-4 w-4 text-primary shrink-0" />} label="Reçu le" value={formatDate(registration.createdAt)} />
        <div className="sm:col-span-2 flex items-center gap-2.5 rounded-xl border bg-muted/20 p-3">
          {registration.programRead ? <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" /> : <XCircle className="h-4 w-4 text-destructive shrink-0" />}
          <span className="text-muted-foreground">Programme pédagogique consulté : <b className="text-foreground">{registration.programRead ? "Oui, pris en connaissance" : "Non consultée"}</b></span>
        </div>
      </div>
      <div className="space-y-1.5">
        <Label className="text-xs font-semibold text-muted-foreground">Message / Motivation du candidat</Label>
        <div className="rounded-xl bg-muted/30 p-4 text-xs leading-relaxed text-foreground border whitespace-pre-wrap">{registration.notes || "Aucun message ou note laissé par le candidat."}</div>
      </div>
    </div>
  );
}

function InfoTile({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return <div className="flex items-center gap-2.5 rounded-xl border bg-muted/20 p-3">{icon}<div><p className="text-muted-foreground">{label}</p><p className="font-medium text-foreground">{value}</p></div></div>;
}

function formatDate(dateStr?: string | null) {
  if (!dateStr) return "-";
  return new Date(dateStr.replace("Z", "")).toLocaleString("fr-FR", { dateStyle: "medium", timeStyle: "short" });
}
