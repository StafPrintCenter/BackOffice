import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { RichTextEditor } from "@/components/site";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  INTERNSHIP_EDITABLE_FIELDS,
  type InternshipEditableField,
} from "@/data/internshipRequests";

export function RequestInfoDialog({
  open,
  message,
  editableFields,
  error,
  isPending,
  onOpenChange,
  onMessageChange,
  onEditableFieldsChange,
  onSubmit,
}: {
  open: boolean;
  message: string;
  editableFields: InternshipEditableField[];
  error: string;
  isPending: boolean;
  onOpenChange: (open: boolean) => void;
  onMessageChange: (message: string) => void;
  onEditableFieldsChange: (fields: InternshipEditableField[]) => void;
  onSubmit: () => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85vh] max-w-2xl overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Demander des informations</DialogTitle>
          <DialogDescription>
            Ce message sera envoyé au candidat pour lui demander des précisions.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-2">
          <div>
            <Label id="request-info-message-label">Message</Label>
            <RichTextEditor
              value={message}
              onChange={onMessageChange}
              ariaLabelledBy="request-info-message-label"
              placeholder="Ex : Veuillez nous transmettre votre pièce d'identité..."
              minHeightClassName="min-h-[160px]"
            />
          </div>
          <fieldset className="space-y-2">
            <legend className="text-sm font-medium">Champs que le candidat peut modifier</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {INTERNSHIP_EDITABLE_FIELDS.map(({ value, label }) => (
                <label key={value} className="flex items-center gap-2 text-sm">
                  <Checkbox
                    checked={editableFields.includes(value)}
                    onCheckedChange={(checked) =>
                      onEditableFieldsChange(
                        checked
                          ? [...editableFields, value]
                          : editableFields.filter((field) => field !== value),
                      )
                    }
                  />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>
          {error && <p className="text-xs text-destructive">{error}</p>}
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Annuler
          </Button>
          <Button className="cursor-pointer" onClick={onSubmit} disabled={isPending}>
            {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Envoyer la demande
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
