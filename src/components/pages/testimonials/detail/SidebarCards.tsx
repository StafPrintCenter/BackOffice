import { Calendar, Layers, Sparkles, Star } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import type { APIAdminTestimonial, AdminTestimonialPayload } from "@/data/testimonials";

interface Props {
  testimonial: APIAdminTestimonial;
  isEditing: boolean;
  form: AdminTestimonialPayload;
  onChangeForm: (form: AdminTestimonialPayload) => void;
}

export function TestimonialSidebarCards({ testimonial, isEditing, form, onChangeForm }: Props) {
  const name = isEditing ? form.name : testimonial.name;
  const rating = isEditing ? form.rating : testimonial.rating;

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border bg-card p-6 shadow-sm text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary text-xl font-bold">
          {name ? name.split(" ").map((part) => part[0]).slice(0, 2).join("") : "??"}
        </div>
        <div className="mt-4 flex justify-center gap-1">
          {Array.from({ length: 5 }).map((_, index) => <Star key={index} className={`h-5 w-5 ${index < rating ? "fill-amber-400 text-amber-400" : "text-muted border-muted fill-muted/20"}`} />)}
        </div>
      </div>
      <div className="rounded-2xl border bg-card p-6 shadow-sm">
        <div className="flex items-center gap-2 border-b pb-3 mb-4"><Layers className="h-4 w-4 text-primary" /><h3 className="font-display text-sm font-semibold">Paramètres</h3></div>
        <div className="space-y-4 text-sm">
          <div className="flex items-center justify-between rounded-xl border p-3">
            <Label htmlFor="featured" className="flex items-center gap-2 cursor-pointer font-medium text-xs"><Sparkles className="h-4 w-4 text-amber-500" /><span>Mettre en vedette</span></Label>
            {isEditing ? <Switch id="featured" checked={form.featured} onCheckedChange={(featured) => onChangeForm({ ...form, featured })} /> : <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${testimonial.featured ? "bg-amber-500/10 text-amber-600" : "bg-muted text-muted-foreground"}`}>{testimonial.featured ? "Oui" : "Non"}</span>}
          </div>
          {isEditing && <div><Label htmlFor="rating" className="text-xs text-muted-foreground">Note (1 à 5)</Label><Input id="rating" type="number" min={1} max={5} value={form.rating} onChange={(event) => onChangeForm({ ...form, rating: Math.min(5, Math.max(1, Number(event.target.value))) })} className="mt-1 text-sm" /></div>}
        </div>
      </div>
      <div className="rounded-2xl border bg-card p-6 shadow-sm">
        <div className="flex items-center gap-2 border-b pb-3 mb-4"><Calendar className="h-4 w-4 text-primary" /><h3 className="font-display text-sm font-semibold">Métadonnées</h3></div>
        <div className="space-y-3 text-xs text-muted-foreground">
          <Metadata label="Créé le" value={testimonial.createdAt} />
          <Metadata label="Modifié le" value={testimonial.updatedAt} />
        </div>
      </div>
    </div>
  );
}

function Metadata({ label, value }: { label: string; value: string }) {
  return <div className="flex justify-between"><span>{label}</span><span className="font-medium text-foreground">{new Date(value).toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" })}</span></div>;
}
