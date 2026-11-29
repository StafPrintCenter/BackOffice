import { useEffect, useState } from "react";
import { z } from "zod";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import type { APIAdminTestimonial, AdminTestimonialPayload } from "@/data/testimonials";

const schema = z.object({
  name: z.string().trim().min(1).max(80),
  role: z.string().trim().min(1).max(80),
  quote: z.string().trim().min(10).max(500),
  rating: z.number().min(1).max(5),
  featured: z.boolean(),
});

type FormValues = z.infer<typeof schema>;
const empty: FormValues = { name: "", role: "", quote: "", rating: 5, featured: false };

interface TestimonialCreateModalProps {
  open: boolean;
  testimonial?: APIAdminTestimonial;
  isPending: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (payload: AdminTestimonialPayload) => void;
}

export function TestimonialCreateModal({
  open,
  testimonial,
  isPending,
  onOpenChange,
  onSubmit,
}: TestimonialCreateModalProps) {
  const [form, setForm] = useState<FormValues>(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    setForm(testimonial
      ? { name: testimonial.name, role: testimonial.role, quote: testimonial.quote, rating: testimonial.rating, featured: testimonial.featured }
      : empty);
    setErrors({});
  }, [open, testimonial]);

  const submit = () => {
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      parsed.error.issues.forEach((issue) => { nextErrors[String(issue.path[0])] = issue.message; });
      setErrors(nextErrors);
      return;
    }
    onSubmit(parsed.data);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader><DialogTitle>{testimonial ? "Modifier le témoignage" : "Nouveau témoignage"}</DialogTitle></DialogHeader>
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label>Nom</Label>
              <Input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
              {errors.name && <p className="text-xs text-destructive mt-1">{errors.name}</p>}
            </div>
            <div>
              <Label>Poste</Label>
              <Input value={form.role} onChange={(event) => setForm({ ...form, role: event.target.value })} />
              {errors.role && <p className="text-xs text-destructive mt-1">{errors.role}</p>}
            </div>
            <div>
              <Label>Note (1-5)</Label>
              <Input type="number" min={1} max={5} value={form.rating} onChange={(event) => setForm({ ...form, rating: Number(event.target.value) })} />
              {errors.rating && <p className="text-xs text-destructive mt-1">{errors.rating}</p>}
            </div>
            <div className="flex items-end gap-3">
              <Label className="mb-2">En vedette</Label>
              <Switch checked={form.featured} onCheckedChange={(value) => setForm({ ...form, featured: value })} />
            </div>
          </div>
          <div>
            <Label>Citation</Label>
            <Textarea rows={4} value={form.quote} onChange={(event) => setForm({ ...form, quote: event.target.value })} />
            {errors.quote && <p className="text-xs text-destructive mt-1">{errors.quote}</p>}
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Annuler</Button>
          <Button onClick={submit} disabled={isPending}>{testimonial ? "Enregistrer" : "Créer"}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
