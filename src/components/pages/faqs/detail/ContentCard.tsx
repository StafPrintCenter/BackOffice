import { HelpCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { APIAdminFaq, AdminFaqPayload } from "@/data/faqs";

interface Props {
  faq: APIAdminFaq;
  isEditing: boolean;
  form: AdminFaqPayload;
  onChangeForm: (form: AdminFaqPayload) => void;
}

export function FaqContentCard({ faq, isEditing, form, onChangeForm }: Props) {
  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm">
      <div className="flex items-center gap-2 border-b pb-4">
        <HelpCircle className="h-5 w-5 text-primary" />
        <h2 className="font-display text-lg font-semibold">Contenu de la FAQ</h2>
      </div>
      <div className="mt-6 space-y-5">
        <div>
          <Label htmlFor="question">Question</Label>
          {isEditing ? <Input id="question" value={form.question} onChange={(event) => onChangeForm({ ...form, question: event.target.value })} className="mt-1.5" /> : <h1 className="mt-1.5 font-display text-2xl font-bold">{faq.question}</h1>}
        </div>
        <div>
          <Label htmlFor="answer">Réponse</Label>
          {isEditing ? <Textarea id="answer" rows={8} value={form.answer} onChange={(event) => onChangeForm({ ...form, answer: event.target.value })} className="mt-1.5" /> : <div className="mt-1.5 rounded-xl border bg-muted/20 p-5 text-sm leading-relaxed whitespace-pre-wrap">{faq.answer || "Aucune réponse fournie."}</div>}
        </div>
      </div>
    </div>
  );
}
