import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import type { ReviewInvitationFormValues } from "./FormSchema";

type FormOption = { id: string; title: string };
type ProjectOption = { id: string; title: string };

export function CreateReviewInvitationDialog({
  open,
  form,
  errors,
  forms,
  projects,
  isPending,
  onOpenChange,
  onChange,
  onSubmit,
}: {
  open: boolean;
  form: ReviewInvitationFormValues;
  errors: Record<string, string>;
  forms: FormOption[];
  projects: ProjectOption[];
  isPending: boolean;
  onOpenChange: (open: boolean) => void;
  onChange: (form: ReviewInvitationFormValues) => void;
  onSubmit: () => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader><DialogTitle>Nouvelle invitation</DialogTitle></DialogHeader>
        <div className="space-y-4">
          <div>
            <Label>Formulaire</Label>
            <select
              value={form.review_form_id}
              onChange={(event) => onChange({ ...form, review_form_id: event.target.value })}
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            >
              <option value="">- Choisir -</option>
              {forms.map((reviewForm) => <option key={reviewForm.id} value={reviewForm.id}>{reviewForm.title}</option>)}
            </select>
            {errors.review_form_id && <p className="mt-1 text-xs text-destructive">{errors.review_form_id}</p>}
          </div>
          <div>
            <Label>Projet lié</Label>
            <div className="mt-1 flex flex-wrap gap-2">
              <Button type="button" size="sm" variant={form.project_mode === "none" ? "default" : "outline"} onClick={() => onChange({ ...form, project_mode: "none", project_id: "", project_name: "" })}>Aucun</Button>
              <Button type="button" size="sm" variant={form.project_mode === "existing" ? "default" : "outline"} onClick={() => onChange({ ...form, project_mode: "existing", project_name: "" })}>Projet existant</Button>
              <Button type="button" size="sm" variant={form.project_mode === "custom" ? "default" : "outline"} onClick={() => onChange({ ...form, project_mode: "custom", project_id: "" })}>Nom libre</Button>
            </div>
          </div>
          {form.project_mode === "existing" && (
            <div>
              <Label>Projet</Label>
              <select
                value={form.project_id}
                onChange={(event) => onChange({ ...form, project_id: event.target.value })}
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                <option value="">- Choisir -</option>
                {projects.map((project) => <option key={project.id} value={project.id}>{project.title}</option>)}
              </select>
              {errors.project_id && <p className="mt-1 text-xs text-destructive">{errors.project_id}</p>}
            </div>
          )}
          {form.project_mode === "custom" && (
            <div>
              <Label>Nom du projet</Label>
              <Input value={form.project_name} onChange={(event) => onChange({ ...form, project_name: event.target.value })} />
              {errors.project_name && <p className="mt-1 text-xs text-destructive">{errors.project_name}</p>}
            </div>
          )}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label>Nom du client</Label>
              <Input value={form.client_name} onChange={(event) => onChange({ ...form, client_name: event.target.value })} />
              {errors.client_name && <p className="mt-1 text-xs text-destructive">{errors.client_name}</p>}
            </div>
            <div>
              <Label>E-mail du client</Label>
              <Input type="email" value={form.client_email} onChange={(event) => onChange({ ...form, client_email: event.target.value })} />
              {errors.client_email && <p className="mt-1 text-xs text-destructive">{errors.client_email}</p>}
            </div>
            <div>
              <Label>Réponses max. (optionnel)</Label>
              <Input type="number" min={1} value={form.max_responses ?? ""} onChange={(event) => onChange({ ...form, max_responses: event.target.value === "" ? undefined : Number(event.target.value) })} />
            </div>
            <div>
              <Label>Expire le (optionnel)</Label>
              <Input type="datetime-local" value={form.expires_at} onChange={(event) => onChange({ ...form, expires_at: event.target.value })} />
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Annuler</Button>
          <Button onClick={onSubmit} disabled={isPending}>Créer l'invitation</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
