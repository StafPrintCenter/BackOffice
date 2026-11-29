import { Calendar, Hash, HelpCircle, Layers, Tag } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { APIAdminCategory } from "@/data/categories";
import type { APIAdminFaq, AdminFaqPayload } from "@/data/faqs";

interface FaqContentCardsProps {
  faq: APIAdminFaq;
  categories: APIAdminCategory[];
  isEditing: boolean;
  form: AdminFaqPayload;
  onChangeForm: (form: AdminFaqPayload) => void;
}

export function FaqContentCards({
  faq,
  categories,
  isEditing,
  form,
  onChangeForm,
}: FaqContentCardsProps) {
  const selectedCatId = isEditing ? form.category_id : faq.categoryId;
  const categoryMeta = categories.find(
    (category) =>
      category.id === selectedCatId ||
      category.name.toLowerCase() ===
        (typeof faq.category === "string" ? faq.category.toLowerCase() : ""),
  );
  const categoryColorClass =
    categoryMeta?.colorClass ?? "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300";
  const categoryName =
    categoryMeta?.name ?? (typeof faq.category === "string" ? faq.category : "Sans catégorie");

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="space-y-6 lg:col-span-2">
        <div className="rounded-2xl border bg-card p-6 shadow-sm">
          <div className="flex items-center gap-2 border-b pb-4">
            <HelpCircle className="h-5 w-5 text-primary" />
            <h2 className="font-display text-lg font-semibold">Contenu de la FAQ</h2>
          </div>
          <div className="mt-6 space-y-5">
            <div>
              <Label htmlFor="question">Question</Label>
              {isEditing ? (
                <Input
                  id="question"
                  value={form.question}
                  onChange={(event) => onChangeForm({ ...form, question: event.target.value })}
                  className="mt-1.5"
                />
              ) : (
                <h1 className="mt-1.5 font-display text-2xl font-bold">{faq.question}</h1>
              )}
            </div>
            <div>
              <Label htmlFor="answer">Réponse</Label>
              {isEditing ? (
                <Textarea
                  id="answer"
                  rows={8}
                  value={form.answer}
                  onChange={(event) => onChangeForm({ ...form, answer: event.target.value })}
                  className="mt-1.5"
                />
              ) : (
                <div className="mt-1.5 rounded-xl border bg-muted/20 p-5 text-sm leading-relaxed whitespace-pre-wrap">
                  {faq.answer || "Aucune réponse fournie."}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="space-y-6 lg:col-span-1">
        <div className="rounded-2xl border bg-card p-6 shadow-sm">
          <div className="flex items-center gap-2 border-b pb-3 mb-4">
            <Layers className="h-4 w-4 text-primary" />
            <h3 className="font-display text-sm font-semibold">Organisation</h3>
          </div>
          <div className="space-y-4 text-sm">
            <div>
              <Label htmlFor="category" className="text-xs text-muted-foreground">
                Catégorie
              </Label>
              {isEditing ? (
                <select
                  id="category"
                  value={form.category_id}
                  onChange={(event) => onChangeForm({ ...form, category_id: event.target.value })}
                  className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                >
                  <option value="">- Choisir -</option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              ) : (
                <div className="mt-1">
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${categoryColorClass}`}
                  >
                    <Tag className="h-3 w-3" />
                    {categoryName}
                  </span>
                </div>
              )}
            </div>
            <div>
              <Label htmlFor="order" className="text-xs text-muted-foreground">
                Ordre d'affichage
              </Label>
              {isEditing ? (
                <Input
                  id="order"
                  type="number"
                  value={form.order}
                  onChange={(event) => onChangeForm({ ...form, order: Number(event.target.value) })}
                  className="mt-1 text-sm"
                />
              ) : (
                <div className="mt-1 flex items-center gap-1.5 font-medium text-sm">
                  <Hash className="h-3.5 w-3.5 text-muted-foreground" />
                  <span>Position {faq.order}</span>
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="rounded-2xl border bg-card p-6 shadow-sm">
          <div className="flex items-center gap-2 border-b pb-3 mb-4">
            <Calendar className="h-4 w-4 text-primary" />
            <h3 className="font-display text-sm font-semibold">Métadonnées</h3>
          </div>
          <div className="space-y-3 text-xs text-muted-foreground">
            <div className="flex justify-between">
              <span>Créée le</span>
              <span className="font-medium text-foreground">
                {new Date(faq.createdAt).toLocaleDateString("fr-FR", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Modifiée le</span>
              <span className="font-medium text-foreground">
                {new Date(faq.updatedAt).toLocaleDateString("fr-FR", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
