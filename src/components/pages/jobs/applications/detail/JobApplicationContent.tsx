import {
  Calendar,
  Clock,
  Download,
  Eye,
  FileText,
  GraduationCap,
  Paperclip,
  UserCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import type { APIAdminJobApplication } from "@/data/jobApplications";
import { formatShortDate } from "@/lib/formatDate";

export function JobApplicationContent({
  application,
  cvUrl,
  coverLetterUrl,
  onPreview,
}: {
  application: APIAdminJobApplication;
  cvUrl: string | null;
  coverLetterUrl: string | null;
  onPreview: (file: { url: string; title: string }) => void;
}) {
  return (
    <div className="space-y-6 lg:col-span-2">
      <section className="space-y-4 rounded-2xl border bg-card p-6">
        <div className="flex items-center gap-2 border-b pb-3 font-display text-lg font-semibold">
          <FileText className="h-5 w-5 text-primary" />
          Dossier de candidature
        </div>
        <div className="grid gap-3 rounded-xl border bg-muted/30 p-3 text-xs text-muted-foreground sm:grid-cols-2">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-4 w-4 text-primary" />
            <span>
              Niveau d'étude : <b className="text-foreground">{application.educationLevel}</b>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-primary" />
            <span>
              Reçue le : <b className="text-foreground">{formatShortDate(application.createdAt)}</b>
            </span>
          </div>
        </div>
        <div className="space-y-3">
          <Label className="text-xs font-semibold text-muted-foreground">Documents joints</Label>
          <div className="grid gap-3 sm:grid-cols-2">
            {cvUrl && (
              <DocumentCard
                label="Curriculum Vitae (CV)"
                url={cvUrl}
                title={`CV - ${application.firstName} ${application.lastName}`}
                onPreview={onPreview}
              />
            )}
            {coverLetterUrl && (
              <DocumentCard
                label="Lettre de motivation"
                url={coverLetterUrl}
                title={`Lettre de motivation - ${application.firstName} ${application.lastName}`}
                onPreview={onPreview}
              />
            )}
          </div>
        </div>
        {application.coverLetter && (
          <div>
            <Label className="text-xs font-semibold text-muted-foreground">
              Lettre de motivation (texte)
            </Label>
            <div className="mt-1 whitespace-pre-wrap rounded-xl border bg-muted/40 p-4 text-sm leading-relaxed">
              {application.coverLetter}
            </div>
          </div>
        )}
      </section>
      {(application.reviewedBy || application.reviewedAt) && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-card p-4 text-xs text-muted-foreground">
          {application.reviewedBy && (
            <div className="flex items-center gap-1.5">
              <UserCheck className="h-4 w-4 text-primary" />
              <span>
                Traité par : <b className="text-foreground">{application.reviewedBy}</b>
              </span>
            </div>
          )}
          {application.reviewedAt && (
            <div className="flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-primary" />
              <span>
                Le : <b className="text-foreground">{formatShortDate(application.reviewedAt)}</b>
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function DocumentCard({
  label,
  url,
  title,
  onPreview,
}: {
  label: string;
  url: string;
  title: string;
  onPreview: (file: { url: string; title: string }) => void;
}) {
  return (
    <div className="flex flex-col justify-between gap-2 rounded-xl border bg-muted/20 p-3">
      <div className="flex items-center gap-2 text-xs font-medium">
        <Paperclip className="h-4 w-4 text-primary" />
        <span>{label}</span>
      </div>
      <div className="flex items-center gap-2 pt-1">
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-full text-xs"
          onClick={() => onPreview({ url, title })}
        >
          <Eye className="mr-1.5 h-3.5 w-3.5" />
          Aperçu
        </Button>
        <a
          href={url}
          download
          className="inline-flex items-center justify-center rounded-md border border-input bg-background p-2 text-xs font-medium transition-colors hover:bg-accent"
          title={`Télécharger ${label}`}
        >
          <Download className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}
