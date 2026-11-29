import { Briefcase, Quote, User } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { APIAdminTestimonial, AdminTestimonialPayload } from "@/data/testimonials";

interface Props {
  testimonial: APIAdminTestimonial;
  isEditing: boolean;
  form: AdminTestimonialPayload;
  onChangeForm: (form: AdminTestimonialPayload) => void;
}

export function TestimonialContentCard({ testimonial, isEditing, form, onChangeForm }: Props) {
  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm">
      <div className="flex items-center gap-2 border-b pb-4"><Quote className="h-5 w-5 text-primary" /><h2 className="font-display text-lg font-semibold">Avis du client</h2></div>
      <div className="mt-6 space-y-5">
        <div>
          <Label htmlFor="quote">Témoignage</Label>
          {isEditing ? <Textarea id="quote" rows={6} value={form.quote} onChange={(event) => onChangeForm({ ...form, quote: event.target.value })} className="mt-1.5" /> : <blockquote className="mt-1.5 rounded-xl border bg-muted/20 p-5 text-lg italic font-display leading-relaxed text-foreground">"{testimonial.quote || "Aucune citation fournie."}"</blockquote>}
        </div>
        <div className="grid gap-4 sm:grid-cols-2 pt-2">
          <div>
            <Label htmlFor="name">Nom complet</Label>
            {isEditing ? <Input id="name" value={form.name} onChange={(event) => onChangeForm({ ...form, name: event.target.value })} className="mt-1.5" /> : <div className="mt-1.5 flex items-center gap-2 font-medium"><User className="h-4 w-4 text-muted-foreground" /><span>{testimonial.name}</span></div>}
          </div>
          <div>
            <Label htmlFor="role">Poste / Entreprise</Label>
            {isEditing ? <Input id="role" value={form.role} onChange={(event) => onChangeForm({ ...form, role: event.target.value })} className="mt-1.5" /> : <div className="mt-1.5 flex items-center gap-2 text-muted-foreground"><Briefcase className="h-4 w-4" /><span>{testimonial.role || "Non spécifié"}</span></div>}
          </div>
        </div>
      </div>
    </div>
  );
}
