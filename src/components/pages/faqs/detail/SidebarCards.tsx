import { Calendar, Hash, Layers, Tag } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { APIAdminCategory } from "@/data/categories";
import type { APIAdminFaq, AdminFaqPayload } from "@/data/faqs";

interface Props {
  faq: APIAdminFaq;
  categories: APIAdminCategory[];
  isEditing: boolean;
  form: AdminFaqPayload;
  onChangeForm: (form: AdminFaqPayload) => void;
}

export function FaqSidebarCards({ faq, categories, isEditing, form, onChangeForm }: Props) {
  const selectedCatId = isEditing ? form.category_id : faq.categoryId;
  const category = categories.find(
    (item) =>
      item.id === selectedCatId ||
      item.name.toLowerCase() === (typeof faq.category === "string" ? faq.category.toLowerCase() : ""),
  );
  const categoryColorClass = category?.colorClass ?? "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300";
  const categoryName = category?.name ?? (typeof faq.category === "string" ? faq.category : "Sans catégorie");

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border bg-card p-6 shadow-sm">
        <div className="flex items-center gap-2 border-b pb-3 mb-4"><Layers className="h-4 w-4 text-primary" /><h3 className="font-display text-sm font-semibold">Organisation</h3></div>
        <div className="space-y-4 text-sm">
          <div>
            <Label htmlFor="category" className="text-xs text-muted-foreground">Catégorie</Label>
            {isEditing ? (
              <select id="category" value={form.category_id} onChange={(event) => onChangeForm({ ...form, category_id: event.target.value })} className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                <option value="">- Choisir -</option>
                {categories.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
              </select>
            ) : <div className="mt-1"><span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${categoryColorClass}`}><Tag className="h-3 w-3" />{categoryName}</span></div>}
          </div>
          <div>
            <Label htmlFor="order" className="text-xs text-muted-foreground">Ordre d'affichage</Label>
            {isEditing ? <Input id="order" type="number" value={form.order} onChange={(event) => onChangeForm({ ...form, order: Number(event.target.value) })} className="mt-1 text-sm" /> : <div className="mt-1 flex items-center gap-1.5 font-medium text-sm"><Hash className="h-3.5 w-3.5 text-muted-foreground" /><span>Position {faq.order}</span></div>}
          </div>
        </div>
      </div>
      <div className="rounded-2xl border bg-card p-6 shadow-sm">
        <div className="flex items-center gap-2 border-b pb-3 mb-4"><Calendar className="h-4 w-4 text-primary" /><h3 className="font-display text-sm font-semibold">Métadonnées</h3></div>
        <div className="space-y-3 text-xs text-muted-foreground">
          <Metadata label="Créée le" value={faq.createdAt} />
          <Metadata label="Modifiée le" value={faq.updatedAt} />
        </div>
      </div>
    </div>
  );
}

function Metadata({ label, value }: { label: string; value: string }) {
  return <div className="flex justify-between"><span>{label}</span><span className="font-medium text-foreground">{new Date(value).toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" })}</span></div>;
}
