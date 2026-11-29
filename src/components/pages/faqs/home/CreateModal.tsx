import { useEffect, useState } from "react";
import { z } from "zod";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import type { APIAdminCategory } from "@/data/categories";
import type { APIAdminFaq, AdminFaqPayload } from "@/data/faqs";

const schema = z.object({
  category_id: z.string().trim().min(1, "Choisissez une catégorie"),
  question: z.string().trim().min(5).max(300),
  answer: z.string().trim().min(5).max(2000),
  order: z.number().int().min(0).max(999),
});

type FormValues = z.infer<typeof schema>;

interface FaqCreateModalProps {
  open: boolean;
  faq?: APIAdminFaq;
  categories: APIAdminCategory[];
  nextOrder: number;
  isPending: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (payload: AdminFaqPayload) => void;
}

export function FaqCreateModal({
  open,
  faq,
  categories,
  nextOrder,
  isPending,
  onOpenChange,
  onSubmit,
}: FaqCreateModalProps) {
  const [form, setForm] = useState<FormValues>({ category_id: "", question: "", answer: "", order: nextOrder });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    setForm(faq
      ? { category_id: faq.categoryId, question: faq.question, answer: faq.answer, order: faq.order }
      : { category_id: "", question: "", answer: "", order: nextOrder });
    setErrors({});
  }, [faq, nextOrder, open]);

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
        <DialogHeader><DialogTitle>{faq ? "Modifier la FAQ" : "Nouvelle FAQ"}</DialogTitle></DialogHeader>
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label>Catégorie</Label>
              <select value={form.category_id} onChange={(event) => setForm({ ...form, category_id: event.target.value })} className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                <option value="">- Choisir -</option>
                {categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
              </select>
              {errors.category_id && <p className="text-xs text-destructive mt-1">{errors.category_id}</p>}
            </div>
            <div>
              <Label>Ordre</Label>
              <Input type="number" value={form.order} onChange={(event) => setForm({ ...form, order: Number(event.target.value) })} />
              {errors.order && <p className="text-xs text-destructive mt-1">{errors.order}</p>}
            </div>
          </div>
          <div>
            <Label>Question</Label>
            <Input value={form.question} onChange={(event) => setForm({ ...form, question: event.target.value })} />
            {errors.question && <p className="text-xs text-destructive mt-1">{errors.question}</p>}
          </div>
          <div>
            <Label>Réponse</Label>
            <Textarea rows={5} value={form.answer} onChange={(event) => setForm({ ...form, answer: event.target.value })} />
            {errors.answer && <p className="text-xs text-destructive mt-1">{errors.answer}</p>}
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Annuler</Button>
          <Button onClick={submit} disabled={isPending}>{faq ? "Enregistrer" : "Créer"}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
