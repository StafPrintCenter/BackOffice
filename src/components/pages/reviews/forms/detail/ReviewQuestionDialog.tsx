import { Plus, Trash2 } from "lucide-react";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
  CHOICE_QUESTION_TYPES,
  REVIEW_QUESTION_TYPES,
  REVIEW_QUESTION_TYPE_LABELS,
  type QuestionFormValues,
  type ReviewQuestionOption,
  type ReviewQuestionType,
} from "@/data/reviewsForms";

export function ReviewQuestionDialog({
  open,
  isEditing,
  isPending,
  form,
  errors,
  onOpenChange,
  onChange,
  onUpdateOption,
  onAddOption,
  onRemoveOption,
  onSubmit,
}: {
  open: boolean;
  isEditing: boolean;
  isPending: boolean;
  form: QuestionFormValues;
  errors: Record<string, string>;
  onOpenChange: (open: boolean) => void;
  onChange: (form: QuestionFormValues) => void;
  onUpdateOption: (index: number, patch: Partial<ReviewQuestionOption>) => void;
  onAddOption: () => void;
  onRemoveOption: (index: number) => void;
  onSubmit: () => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85vh] max-w-xl overflow-y-auto">
        <DialogHeader><DialogTitle>{isEditing ? "Modifier la question" : "Nouvelle question"}</DialogTitle></DialogHeader>
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label>Type de question</Label>
              <select value={form.type} onChange={(event) => onChange({ ...form, type: event.target.value as ReviewQuestionType })} className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                {REVIEW_QUESTION_TYPES.map((type) => <option key={type} value={type}>{REVIEW_QUESTION_TYPE_LABELS[type]}</option>)}
              </select>
            </div>
            <div className="flex items-end gap-3"><Label className="mb-2">Réponse obligatoire</Label><Switch checked={form.is_required} onCheckedChange={(value) => onChange({ ...form, is_required: value })} /></div>
          </div>
          <div>
            <Label>Titre de la question</Label>
            <Input value={form.title} onChange={(event) => onChange({ ...form, title: event.target.value })} placeholder="Ex : Votre nom complet" />
            {errors.title && <p className="mt-1 text-xs text-destructive">{errors.title}</p>}
          </div>
          <div><Label>Texte d'aide (optionnel)</Label><Input value={form.description} onChange={(event) => onChange({ ...form, description: event.target.value })} placeholder="Aide affichée sous la question" /></div>
          {(form.type === "short_text" || form.type === "long_text") && (
            <div>
              <Label>Nombre maximum de caractères (optionnel)</Label>
              <Input type="number" min={1} value={form.maxLength} onChange={(event) => onChange({ ...form, maxLength: event.target.value })} placeholder={form.type === "short_text" ? "Ex : 100" : "Ex : 2000"} />
            </div>
          )}
          {form.type === "number" && (
            <div className="grid gap-4 sm:grid-cols-2">
              <div><Label>Valeur minimum (optionnel)</Label><Input type="number" value={form.min} onChange={(event) => onChange({ ...form, min: event.target.value })} /></div>
              <div>
                <Label>Valeur maximum (optionnel)</Label>
                <Input type="number" value={form.max} onChange={(event) => onChange({ ...form, max: event.target.value })} />
                {errors.max && <p className="mt-1 text-xs text-destructive">{errors.max}</p>}
              </div>
            </div>
          )}
          {form.type === "file" && (
            <div><Label>Taille maximale du fichier (en Ko)</Label><Input type="number" min={1} value={form.maxSizeKb} onChange={(event) => onChange({ ...form, maxSizeKb: event.target.value })} placeholder="Ex : 5120 (= 5 Mo)" /></div>
          )}
          {CHOICE_QUESTION_TYPES.includes(form.type) && (
            <div>
              <Label>Options proposées</Label>
              <div className="space-y-2">
                {form.options.map((option, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <Input value={option.label} onChange={(event) => onUpdateOption(index, { label: event.target.value })} placeholder={`Option ${index + 1}`} className="flex-1" />
                    <Button variant="ghost" size="sm" className="text-destructive hover:bg-destructive/10" onClick={() => onRemoveOption(index)}>
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                ))}
                <Button type="button" variant="outline" size="sm" onClick={onAddOption}><Plus className="mr-1 h-3.5 w-3.5" /> Ajouter une option</Button>
              </div>
              {errors.options && <p className="mt-1 text-xs text-destructive">{errors.options}</p>}
            </div>
          )}
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Annuler</Button>
          <Button onClick={onSubmit} disabled={isPending}>{isEditing ? "Enregistrer" : "Ajouter"}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
