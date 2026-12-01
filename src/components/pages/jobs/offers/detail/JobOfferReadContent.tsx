import { Link } from "@tanstack/react-router";
import {
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  Eye,
  EyeOff,
  GraduationCap,
  Laptop,
  Link2,
  ListChecks,
  MapPin,
  Users2,
} from "lucide-react";
import type { ReactNode } from "react";
import type { APIAdminJobOffer, APIAdminJobOfferApplicant } from "@/data/jobOffers";
import {
  getJobOfferStatusBadge,
  JOB_EDUCATION_LEVEL_LABELS,
  JOB_OFFER_CONTRACT_LABELS,
  JOB_OFFER_STATUS_LABELS,
  JOB_OFFER_WORK_MODE_LABELS,
} from "@/data/jobOffers";
import {
  getJobApplicationStatusBadge,
  JOB_APPLICATION_STATUS_LABELS,
} from "@/data/jobApplications";
import { formatShortDate } from "@/lib/formatDate";

export function JobOfferReadContent({
  offer,
  applicants,
}: {
  offer: APIAdminJobOffer;
  applicants: APIAdminJobOfferApplicant[];
}) {
  const salaryMin =
    offer.salaryMin != null && offer.salaryMin !== ""
      ? Number(offer.salaryMin).toLocaleString()
      : null;
  const salaryMax =
    offer.salaryMax != null && offer.salaryMax !== ""
      ? Number(offer.salaryMax).toLocaleString()
      : null;
  const salary =
    salaryMin && salaryMax
      ? `${salaryMin} - ${salaryMax} FCFA`
      : salaryMin
        ? `${salaryMin} FCFA`
        : "-";

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="space-y-6 lg:col-span-2">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span
              className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-medium ${getJobOfferStatusBadge(offer.status)}`}
            >
              {JOB_OFFER_STATUS_LABELS[offer.status]}
            </span>
            <span
              className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-medium ${offer.isVisible ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-600" : "border-transparent bg-muted text-muted-foreground"}`}
            >
              {offer.isVisible ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
              {offer.isVisible ? "Publique" : "Masquée"}
            </span>
            <span className="rounded-full bg-muted px-2.5 py-0.5 font-medium">
              {JOB_OFFER_CONTRACT_LABELS[offer.contractType]}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-0.5 font-medium">
              <Laptop className="h-3 w-3" />
              {JOB_OFFER_WORK_MODE_LABELS[offer.workMode]}
            </span>
            <span className="rounded-full bg-muted px-2.5 py-0.5 font-medium">
              {offer.applicationsCount} candidature{offer.applicationsCount > 1 ? "s" : ""}
            </span>
            {offer.createdBy && (
              <span className="rounded-full bg-muted px-2.5 py-0.5">Par {offer.createdBy}</span>
            )}
          </div>
          <h1 className="mt-3 font-display text-3xl font-bold">{offer.title}</h1>
          <p className="mt-1 text-sm italic text-muted-foreground">{offer.summary}</p>
          <p className="mt-3 whitespace-pre-wrap leading-relaxed text-muted-foreground">
            {offer.description}
          </p>
        </div>
        {offer.missions.length > 0 && (
          <ListCard
            title="Missions"
            icon={<ListChecks className="h-4 w-4 text-primary" />}
            items={offer.missions}
          />
        )}
        {offer.profile.length > 0 && (
          <ListCard
            title="Profil recherché"
            icon={<Briefcase className="h-4 w-4 text-primary" />}
            items={offer.profile}
          >
            <p className="text-[11px] text-muted-foreground/70">
              Champ verrouillé après création - non modifiable via l'admin.
            </p>
          </ListCard>
        )}
        <section className="space-y-3 rounded-2xl border bg-card p-6">
          <div className="flex items-center gap-2 text-base font-semibold">
            <Users2 className="h-4 w-4 text-primary" />
            Candidatures ({applicants.length})
          </div>
          {applicants.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              Aucune candidature reçue pour le moment.
            </p>
          ) : (
            <div className="divide-y rounded-lg border">
              {applicants.map((applicant) => (
                <Link
                  key={applicant.id}
                  to="/jobs/applications/$id"
                  params={{ id: applicant.id }}
                  className="flex items-center justify-between gap-3 p-3 text-sm hover:bg-muted/40"
                >
                  <div>
                    <div className="font-medium">
                      {applicant.firstName} {applicant.lastName}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Envoyée le {new Date(applicant.submittedAt).toLocaleDateString("fr-FR")}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium ${getJobApplicationStatusBadge(applicant.status)}`}
                    >
                      {JOB_APPLICATION_STATUS_LABELS[applicant.status]}
                    </span>
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
      <aside className="h-fit space-y-4 lg:sticky lg:top-6">
        <section className="space-y-4 rounded-2xl border bg-card p-6">
          <div className="border-b pb-3">
            <div className="text-xs font-medium text-muted-foreground">Salaire proposé</div>
            <div className="mt-1 font-display text-2xl font-bold text-primary">{salary}</div>
            <p className="mt-1 text-[11px] text-muted-foreground/70">Verrouillé après création.</p>
          </div>
          <div className="space-y-3 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Building2 className="h-4 w-4 shrink-0 text-muted-foreground/70" />
              <span>
                Département : <strong className="text-foreground">{offer.department || "-"}</strong>
              </span>
            </div>
            {offer.workMode !== "teletravail" && (
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4 shrink-0 text-muted-foreground/70" />
                <span>
                  Lieu : <strong className="text-foreground">{offer.location || "-"}</strong>
                </span>
              </div>
            )}
            <div className="flex items-center gap-2 text-muted-foreground">
              <Users2 className="h-4 w-4 shrink-0 text-muted-foreground/70" />
              <span>
                Postes ouverts :{" "}
                <strong className="text-foreground">{offer.numPositions ?? "-"}</strong>
              </span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <GraduationCap className="h-4 w-4 shrink-0 text-muted-foreground/70" />
              <span>
                Niveau requis :{" "}
                <strong className="text-foreground">
                  {offer.educationLevel ? JOB_EDUCATION_LEVEL_LABELS[offer.educationLevel] : "-"}
                </strong>
              </span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Link2 className="h-4 w-4 shrink-0 text-muted-foreground/70" />
              <span>
                Slug :{" "}
                <code className="rounded bg-muted px-1.5 py-0.5 text-xs text-foreground">
                  {offer.slug}
                </code>
              </span>
            </div>
            <div className="space-y-2.5 border-t pt-3 text-xs text-muted-foreground">
              <MetadataRow
                icon={<Calendar className="h-3.5 w-3.5" />}
                label="Créée le :"
                value={formatShortDate(offer.createdAt)}
              />
              <MetadataRow
                icon={<Clock className="h-3.5 w-3.5" />}
                label="Modifiée le :"
                value={formatShortDate(offer.updatedAt)}
              />
              {offer.publishedAt && (
                <MetadataRow
                  icon={<CheckCircle2 className="h-3.5 w-3.5" />}
                  label="Publiée le :"
                  value={formatShortDate(offer.publishedAt)}
                />
              )}
              <MetadataRow
                icon={<Calendar className="h-3.5 w-3.5" />}
                label="Expire le :"
                value={formatShortDate(offer.expiresAt)}
              />
            </div>
          </div>
        </section>
      </aside>
    </div>
  );
}

function ListCard({
  title,
  icon,
  items,
  children,
}: {
  title: string;
  icon: ReactNode;
  items: string[];
  children?: ReactNode;
}) {
  return (
    <section className="space-y-3 rounded-2xl border bg-card p-6">
      <div className="flex items-center gap-2 text-base font-semibold">
        {icon}
        {title}
      </div>
      <ul className="list-inside list-disc space-y-1.5 text-sm text-muted-foreground">
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
      {children}
    </section>
  );
}

function MetadataRow({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="flex items-center gap-1.5">
        {icon}
        {label}
      </span>
      <span className="font-medium text-foreground">{value}</span>
    </div>
  );
}
