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
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function RequestInfoDialog({
  open,
  message,
  error,
  isPending,
  onOpenChange,
  onMessageChange,
  onSubmit,
}: {
  open: boolean;
  message: string;
  error: string;
  isPending: boolean;
  onOpenChange: (open: boolean) => void;
  onMessageChange: (message: string) => void;
  onSubmit: () => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Demander des informations</DialogTitle>
          <DialogDescription>
            Ce message sera envoyé au candidat pour lui demander des précisions.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-2">
          <div>
            <Label>Message</Label>
            <Textarea
              rows={4}
              placeholder="Ex : Veuillez nous transmettre votre pièce d'identité..."
              value={message}
              onChange={(event) => onMessageChange(event.target.value)}
            />
            {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Annuler
          </Button>
          <Button onClick={onSubmit} disabled={isPending}>
            {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Envoyer la demande
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
