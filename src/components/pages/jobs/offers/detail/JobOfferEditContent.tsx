import { FileText, ListChecks, Plus, Settings2, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { JobEducationLevel, JobOfferWorkMode } from "@/data/jobOffers";
import { JOB_EDUCATION_LEVEL_LABELS, JOB_OFFER_WORK_MODE_LABELS } from "@/data/jobOffers";

export interface JobOfferEditValues {
  title: string;
  summary: string;
  department: string;
  workMode: JobOfferWorkMode;
  location: string;
  numPositions: string;
  description: string;
  missions: string[];
  educationLevel: JobEducationLevel | "";
  expiresAt: string;
}

export function JobOfferEditContent({
  form,
  onChange,
}: {
  form: JobOfferEditValues;
  onChange: (form: JobOfferEditValues) => void;
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="space-y-6 lg:col-span-8">
        <section className="space-y-4 rounded-2xl border bg-card p-6">
          <div className="flex items-center gap-2 border-b pb-3 text-base font-semibold">
            <FileText className="h-4 w-4 text-primary" />
            Détails principaux
          </div>
          <div className="space-y-4">
            <div>
              <Label>Titre du poste</Label>
              <Input
                className="mt-1"
                value={form.title}
                onChange={(event) => onChange({ ...form, title: event.target.value })}
              />
            </div>
            <div>
              <Label>Résumé court</Label>
              <Input
                className="mt-1"
                value={form.summary}
                onChange={(event) => onChange({ ...form, summary: event.target.value })}
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label>Département</Label>
                <Input
                  className="mt-1"
                  value={form.department}
                  onChange={(event) => onChange({ ...form, department: event.target.value })}
                />
              </div>
              <div>
                <Label>Mode de travail</Label>
                <select
                  value={form.workMode}
                  onChange={(event) =>
                    onChange({ ...form, workMode: event.target.value as JobOfferWorkMode })
                  }
                  className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                >
                  {Object.entries(JOB_OFFER_WORK_MODE_LABELS).map(([key, label]) => (
                    <option key={key} value={key}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>
              {form.workMode !== "teletravail" && (
                <div>
                  <Label>Lieu</Label>
                  <Input
                    className="mt-1"
                    value={form.location}
                    onChange={(event) => onChange({ ...form, location: event.target.value })}
                  />
                </div>
              )}
              <div>
                <Label>Nombre de postes</Label>
                <Input
                  type="number"
                  min={1}
                  className="mt-1"
                  value={form.numPositions}
                  onChange={(event) => onChange({ ...form, numPositions: event.target.value })}
                />
              </div>
              <div>
                <Label>Niveau d'étude requis</Label>
                <select
                  value={form.educationLevel}
                  onChange={(event) =>
                    onChange({
                      ...form,
                      educationLevel: event.target.value as JobEducationLevel | "",
                    })
                  }
                  className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                >
                  <option value="">- Non spécifié -</option>
                  {Object.entries(JOB_EDUCATION_LEVEL_LABELS).map(([key, label]) => (
                    <option key={key} value={key}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <Label>Description du poste</Label>
              <Textarea
                rows={5}
                className="mt-1"
                value={form.description}
                onChange={(event) => onChange({ ...form, description: event.target.value })}
              />
            </div>
          </div>
        </section>
        <section className="space-y-4 rounded-2xl border bg-card p-6">
          <div className="flex items-center justify-between border-b pb-3">
            <div className="flex items-center gap-2 text-base font-semibold">
              <ListChecks className="h-4 w-4 text-primary" />
              Missions
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => onChange({ ...form, missions: [...form.missions, ""] })}
            >
              <Plus className="mr-1 h-3.5 w-3.5" />
              Ajouter
            </Button>
          </div>
          <div className="space-y-2">
            {form.missions.map((mission, index) => (
              <div key={index} className="flex gap-2">
                <Input
                  placeholder={`Mission n°${index + 1}`}
                  value={mission}
                  onChange={(event) =>
                    onChange({
                      ...form,
                      missions: form.missions.map((item, itemIndex) =>
                        itemIndex === index ? event.target.value : item,
                      ),
                    })
                  }
                />
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label={`Supprimer la mission ${index + 1}`}
                  onClick={() =>
                    onChange({
                      ...form,
                      missions: form.missions.filter((_, itemIndex) => itemIndex !== index),
                    })
                  }
                >
                  <Trash2 className="h-3.5 w-3.5 text-destructive" />
                </Button>
              </div>
            ))}
          </div>
        </section>
        <div className="rounded-xl border border-dashed bg-muted/20 p-4 text-xs text-muted-foreground">
          Le type de contrat, le profil recherché et la fourchette salariale ne sont plus
          modifiables après création.
        </div>
      </div>
      <div className="space-y-6 lg:col-span-4">
        <section className="space-y-4 rounded-2xl border bg-card p-6">
          <div className="flex items-center gap-2 border-b pb-3 text-base font-semibold">
            <Settings2 className="h-4 w-4 text-primary" />
            Échéance
          </div>
          <div>
            <Label>Date d'expiration</Label>
            <Input
              type="datetime-local"
              className="mt-1"
              value={form.expiresAt}
              onChange={(event) => onChange({ ...form, expiresAt: event.target.value })}
            />
          </div>
        </section>
      </div>
    </div>
  );
}
