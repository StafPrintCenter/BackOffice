import {
  Building2,
  Calendar,
  Clock,
  Download,
  Eye,
  FileText,
  GraduationCap,
  Paperclip,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { INTERNSHIP_EDITABLE_FIELDS, type APIAdminInternshipRequest } from "@/data/internshipRequests";
import { formatShortDate } from "@/lib/formatDate";
import { resolveStorageUrl } from "@/lib/api/file";

export function InternshipRequestContent({
  request,
  cvUrl,
  onPreview,
}: {
  request: APIAdminInternshipRequest;
  cvUrl: string | null;
  onPreview: (file: { url: string; title: string }) => void;
}) {
  const candidateChanges = request.candidateChanges ?? {};

  return (
    <div className="space-y-6 lg:col-span-2">
      <section className="space-y-4 rounded-2xl border bg-card p-6">
        <div className="flex items-center gap-2 border-b pb-3 font-display text-lg font-semibold">
          <FileText className="h-5 w-5 text-primary" />
          Dossier de candidature
        </div>
        <div className="grid gap-3 rounded-xl border bg-muted/30 p-3 text-xs text-muted-foreground sm:grid-cols-2">
          <div className="flex items-center gap-2">
            <Building2 className="h-4 w-4 text-primary" />
            <span>
              Établissement : <b className="text-foreground">{request.institution || "-"}</b>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <GraduationCap className="h-4 w-4 text-primary" />
            <span>
              Filière : <b className="text-foreground">{request.fieldOfStudy || "-"}</b>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-primary" />
            <span>
              Début souhaité :{" "}
              <b className="text-foreground">
                {request.desiredStartDate
                  ? new Date(request.desiredStartDate).toLocaleDateString("fr-FR")
                  : "-"}
              </b>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-primary" />
            <span>
              Durée : <b className="text-foreground">{request.duration || "-"}</b>
            </span>
          </div>
          <div className="flex items-center gap-2 sm:col-span-2">
            <Calendar className="h-4 w-4 text-primary" />
            <span>
              Reçue le : <b className="text-foreground">{formatShortDate(request.createdAt)}</b>
            </span>
          </div>
        </div>
        {cvUrl && (
          <div className="flex flex-col justify-between gap-2 rounded-xl border bg-muted/20 p-3">
            <div className="flex items-center gap-2 text-xs font-medium">
              <Paperclip className="h-4 w-4 text-primary" />
              <span>Curriculum Vitae (CV)</span>
            </div>
            <div className="flex items-center gap-2 pt-1">
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="w-full text-xs"
                onClick={() =>
                  onPreview({ url: cvUrl, title: `CV - ${request.firstName} ${request.lastName}` })
                }
              >
                <Eye className="mr-1.5 h-3.5 w-3.5" />
                Aperçu
              </Button>
              <a
                href={cvUrl}
                download
                className="inline-flex items-center justify-center rounded-md border border-input bg-background p-2 text-xs font-medium transition-colors hover:bg-accent"
                title="Télécharger le CV"
              >
                <Download className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        )}
        {request.message && (
          <div>
            <Label className="text-xs font-semibold text-muted-foreground">
              Message du candidat
            </Label>
            <div className="mt-1 whitespace-pre-wrap rounded-xl border bg-muted/40 p-4 text-sm leading-relaxed">
              {request.message}
            </div>
          </div>
        )}
        {request.infoRequestedMessage && (
          <div>
            <Label className="text-xs font-semibold text-muted-foreground">
              Informations demandées au candidat
            </Label>
            <div
              className="rich-text-content mt-1 rounded-xl border border-violet-500/20 bg-violet-500/5 p-4 text-sm leading-relaxed"
              dangerouslySetInnerHTML={{ __html: request.infoRequestedMessage }}
            />
          </div>
        )}
        {Object.keys(candidateChanges).length > 0 && (
          <div>
            <Label className="text-xs font-semibold text-muted-foreground">
              Modifications renvoyées par le candidat
            </Label>
            <div className="mt-2 overflow-x-auto rounded-xl border">
              <table className="w-full min-w-lg text-left text-sm">
                <thead className="bg-muted/40 text-xs text-muted-foreground">
                  <tr>
                    <th className="px-3 py-2 font-medium">Champ</th>
                    <th className="px-3 py-2 font-medium">Ancienne valeur</th>
                    <th className="px-3 py-2 font-medium">Nouvelle valeur</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(candidateChanges).map(([field, change]) => {
                    if (!change) return null;
                    const label =
                      INTERNSHIP_EDITABLE_FIELDS.find((item) => item.value === field)?.label ??
                      field;

                    return (
                      <tr key={field} className="border-t align-top">
                        <th className="px-3 py-2 font-medium">{label}</th>
                        {[change.old, change.new].map((value, index) => (
                          <td key={index} className="px-3 py-2">
                            {field === "cv" && value ? (
                              <a
                                href={resolveStorageUrl(value) ?? value}
                                target="_blank"
                                rel="noreferrer"
                                className="text-primary underline"
                              >
                                Consulter le CV
                              </a>
                            ) : (
                              <span className="whitespace-pre-wrap">{value || "-"}</span>
                            )}
                          </td>
                        ))}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
