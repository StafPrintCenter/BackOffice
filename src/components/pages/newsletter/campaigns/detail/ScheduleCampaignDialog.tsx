import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export function ScheduleCampaignDialog({
  open,
  scheduledAt,
  isPending,
  onOpenChange,
  onScheduledAtChange,
  onSubmit,
}: {
  open: boolean;
  scheduledAt: string;
  isPending: boolean;
  onOpenChange: (open: boolean) => void;
  onScheduledAtChange: (value: string) => void;
  onSubmit: () => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader><DialogTitle>Programmer la campagne</DialogTitle></DialogHeader>
        <div className="space-y-4 py-2">
          <div>
            <Label>Date et heure d'envoi</Label>
            <Input type="datetime-local" value={scheduledAt} onChange={(event) => onScheduledAtChange(event.target.value)} className="mt-1" />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Annuler</Button>
          <Button onClick={onSubmit} disabled={!scheduledAt || isPending}>Programmer</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
