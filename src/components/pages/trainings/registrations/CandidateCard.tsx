import { Link } from "@tanstack/react-router";
import { GraduationCap, Mail, Phone, ShieldCheck, User } from "lucide-react";
import { getStatusBadge, getStatusLabel } from "@/data/trainingRegistrations";
import type { useAdminTrainingRegistrationDetail } from "@/stores/useTrainingRegistrationsStore";

type Registration = NonNullable<ReturnType<typeof useAdminTrainingRegistrationDetail>["item"]>;

export function CandidateCard({ registration }: { registration: Registration }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border bg-card p-6 shadow-sm">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <Link to="/trainings/catalogs/$id" params={{ id: registration.trainingId }} className="inline-flex items-center gap-1.5 rounded-lg bg-primary/10 px-3 py-1 text-xs font-semibold text-primary transition-colors hover:bg-primary/20">
              <GraduationCap className="h-3.5 w-3.5" /> {registration.training}
            </Link>
            <span className={`inline-flex items-center rounded-full border px-3 py-0.5 text-xs font-medium ${getStatusBadge(registration.status)}`}>{getStatusLabel(registration.status)}</span>
          </div>
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-foreground">{registration.firstName} {registration.lastName}</h1>
            <p className="text-xs text-muted-foreground mt-0.5">Dossier d'inscription N° <span className="font-mono">{registration.id.substring(0, 8)}</span></p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-muted-foreground pt-1">
            <a href={`mailto:${registration.email}`} className="hover:text-primary inline-flex items-center gap-1.5 transition-colors"><Mail className="h-3.5 w-3.5 text-primary" /> {registration.email}</a>
            <span className="text-border">•</span>
            <a href={`tel:${registration.phone}`} className="hover:text-primary inline-flex items-center gap-1.5 transition-colors"><Phone className="h-3.5 w-3.5 text-primary" /> {registration.phone}</a>
          </div>
        </div>
        {registration.studentId ? (
          <div className="inline-flex items-center gap-2 rounded-xl bg-emerald-500/10 border border-emerald-200 dark:border-emerald-800 p-3 text-xs text-emerald-700 dark:text-emerald-400">
            <ShieldCheck className="h-5 w-5 shrink-0" />
            <div><p className="font-semibold">Compte élève créé</p><p className="text-[11px] opacity-80">Rattaché à l'espace membre</p></div>
          </div>
        ) : (
          <div className="inline-flex items-center gap-2 rounded-xl bg-muted/50 border p-3 text-xs text-muted-foreground">
            <User className="h-5 w-5 shrink-0" />
            <div><p className="font-medium">Pas de compte élève</p><p className="text-[11px] opacity-75">Aucun profil associé</p></div>
          </div>
        )}
      </div>
    </div>
  );
}
