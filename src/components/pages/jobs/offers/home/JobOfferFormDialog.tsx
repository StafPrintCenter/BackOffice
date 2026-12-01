import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  JOB_EDUCATION_LEVEL_LABELS,
  JOB_OFFER_CONTRACT_LABELS,
  JOB_OFFER_WORK_MODE_LABELS,
  type JobEducationLevel,
} from "@/data/jobOffers";
import type { JobOfferFormValues } from "./FormSchema";

export function JobOfferFormDialog({
  open,
  form,
  errors,
  isPending,
  onOpenChange,
  onFormChange,
  onSubmit,
}: {
  open: boolean;
  form: JobOfferFormValues;
  errors: Record<string, string>;
  isPending: boolean;
  onOpenChange: (open: boolean) => void;
  onFormChange: (form: JobOfferFormValues) => void;
  onSubmit: () => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Nouvelle offre d'emploi</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div>
            <Label>Titre du poste</Label>
            <Input
              value={form.title}
              onChange={(event) => onFormChange({ ...form, title: event.target.value })}
            />
            {errors.title && <p className="mt-1 text-xs text-destructive">{errors.title}</p>}
          </div>
          <div>
            <Label>Résumé court</Label>
            <Input
              value={form.summary}
              onChange={(event) => onFormChange({ ...form, summary: event.target.value })}
              placeholder="Distinct de la description complète"
            />
            {errors.summary && <p className="mt-1 text-xs text-destructive">{errors.summary}</p>}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label>Département</Label>
              <Input
                value={form.department}
                onChange={(event) => onFormChange({ ...form, department: event.target.value })}
              />
            </div>
            <div>
              <Label>Type de contrat</Label>
              <select
                value={form.contractType}
                onChange={(event) =>
                  onFormChange({
                    ...form,
                    contractType: event.target.value as JobOfferFormValues["contractType"],
                  })
                }
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                {Object.entries(JOB_OFFER_CONTRACT_LABELS).map(([key, label]) => (
                  <option key={key} value={key}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <Label>Mode de travail</Label>
              <select
                value={form.workMode}
                onChange={(event) =>
                  onFormChange({
                    ...form,
                    workMode: event.target.value as JobOfferFormValues["workMode"],
                  })
                }
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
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
                  value={form.location}
                  onChange={(event) => onFormChange({ ...form, location: event.target.value })}
                />
                {errors.location && (
                  <p className="mt-1 text-xs text-destructive">{errors.location}</p>
                )}
              </div>
            )}
            <div>
              <Label>Nombre de postes</Label>
              <Input
                type="number"
                min={1}
                value={form.numPositions}
                onChange={(event) => onFormChange({ ...form, numPositions: event.target.value })}
              />
            </div>
            <div>
              <Label>Niveau d'étude requis</Label>
              <select
                value={form.educationLevel ?? ""}
                onChange={(event) =>
                  onFormChange({
                    ...form,
                    educationLevel: (event.target.value || undefined) as
                      JobEducationLevel | undefined,
                  })
                }
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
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
            <Label>Description</Label>
            <Textarea
              rows={3}
              value={form.description}
              onChange={(event) => onFormChange({ ...form, description: event.target.value })}
            />
            {errors.description && (
              <p className="mt-1 text-xs text-destructive">{errors.description}</p>
            )}
          </div>
          <ArrayField
            label="Missions"
            items={form.missions}
            placeholder="Ex: Gérer la comptabilité"
            onChange={(missions) => onFormChange({ ...form, missions })}
          />
          <ArrayField
            label="Profil recherché"
            items={form.profile}
            placeholder="Ex: Maîtrise Excel"
            onChange={(profile) => onFormChange({ ...form, profile })}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label>Salaire minimum</Label>
              <Input
                type="number"
                value={form.salaryMin}
                onChange={(event) => onFormChange({ ...form, salaryMin: event.target.value })}
              />
            </div>
            <div>
              <Label>Salaire maximum</Label>
              <Input
                type="number"
                value={form.salaryMax}
                onChange={(event) => onFormChange({ ...form, salaryMax: event.target.value })}
              />
            </div>
            <div>
              <Label>Date de publication (optionnel)</Label>
              <Input
                type="datetime-local"
                value={form.publishedAt}
                onChange={(event) => onFormChange({ ...form, publishedAt: event.target.value })}
              />
            </div>
            <div>
              <Label>Date d'expiration</Label>
              <Input
                type="datetime-local"
                value={form.expiresAt}
                onChange={(event) => onFormChange({ ...form, expiresAt: event.target.value })}
              />
              {errors.expiresAt && (
                <p className="mt-1 text-xs text-destructive">{errors.expiresAt}</p>
              )}
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Annuler
          </Button>
          <Button onClick={onSubmit} disabled={isPending}>
            Créer
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function ArrayField({
  label,
  items,
  placeholder,
  onChange,
}: {
  label: string;
  items: string[];
  placeholder: string;
  onChange: (items: string[]) => void;
}) {
  return (
    <div>
      <div className="flex items-center justify-between">
        <Label>{label}</Label>
        <Button type="button" variant="outline" size="sm" onClick={() => onChange([...items, ""])}>
          <Plus className="mr-1 h-3 w-3" />
          Ajouter
        </Button>
      </div>
      <div className="mt-2 space-y-2">
        {items.map((item, index) => (
          <div key={index} className="flex gap-2">
            <Input
              placeholder={placeholder}
              value={item}
              onChange={(event) =>
                onChange(
                  items.map((entry, entryIndex) =>
                    entryIndex === index ? event.target.value : entry,
                  ),
                )
              }
            />
            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label={`Supprimer ${label.toLowerCase()} ${index + 1}`}
              onClick={() => onChange(items.filter((_, entryIndex) => entryIndex !== index))}
            >
              <Trash2 className="h-3 w-3" />
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
