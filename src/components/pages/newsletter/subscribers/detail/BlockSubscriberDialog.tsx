import { Ban, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function BlockSubscriberDialog({
  open,
  onOpenChange,
  reason,
  reasonError,
  isPending,
  onReasonChange,
  onSubmit,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  reason: string;
  reasonError: string;
  isPending: boolean;
  onReasonChange: (reason: string) => void;
  onSubmit: () => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Ban className="h-5 w-5 text-destructive" /> Bloquer cet abonné
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4 pt-2">
          <div>
            <Label className="text-xs">Raison du blocage *</Label>
            <Textarea
              rows={4}
              value={reason}
              onChange={(event) => onReasonChange(event.target.value)}
              placeholder="Ex : demande de désabonnement forcé, adresse invalide, comportement inapproprié..."
              className="mt-1 text-sm"
            />
            {reasonError && <p className="mt-1.5 text-xs font-medium text-destructive">{reasonError}</p>}
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Annuler</Button>
          <Button variant="destructive" onClick={onSubmit} disabled={isPending}>
            {isPending && <Loader2 className="mr-1 h-4 w-4 animate-spin" />}
            Confirmer le blocage
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
