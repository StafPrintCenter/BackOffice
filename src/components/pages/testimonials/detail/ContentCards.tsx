import { Briefcase, Calendar, Layers, Quote, Sparkles, Star, User } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import type { APIAdminTestimonial, AdminTestimonialPayload } from "@/data/testimonials";

interface TestimonialContentCardsProps {
  testimonial: APIAdminTestimonial;
  isEditing: boolean;
  form: AdminTestimonialPayload;
  onChangeForm: (form: AdminTestimonialPayload) => void;
}

export function TestimonialContentCards({
  testimonial,
  isEditing,
  form,
  onChangeForm,
}: TestimonialContentCardsProps) {
  const currentRating = isEditing ? form.rating : testimonial.rating;
  const currentName = isEditing ? form.name : testimonial.name;

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="space-y-6 lg:col-span-2">
        <div className="rounded-2xl border bg-card p-6 shadow-sm">
          <div className="flex items-center gap-2 border-b pb-4">
            <Quote className="h-5 w-5 text-primary" />
            <h2 className="font-display text-lg font-semibold">Avis du client</h2>
          </div>
          <div className="mt-6 space-y-5">
            <div>
              <Label htmlFor="quote">Témoignage</Label>
              {isEditing ? (
                <Textarea
                  id="quote"
                  rows={6}
                  value={form.quote}
                  onChange={(event) => onChangeForm({ ...form, quote: event.target.value })}
                  className="mt-1.5"
                />
              ) : (
                <blockquote className="mt-1.5 rounded-xl border bg-muted/20 p-5 text-lg italic font-display leading-relaxed text-foreground">
                  "{testimonial.quote || "Aucune citation fournie."}"
                </blockquote>
              )}
            </div>
            <div className="grid gap-4 sm:grid-cols-2 pt-2">
              <div>
                <Label htmlFor="name">Nom complet</Label>
                {isEditing ? (
                  <Input
                    id="name"
                    value={form.name}
                    onChange={(event) => onChangeForm({ ...form, name: event.target.value })}
                    className="mt-1.5"
                  />
                ) : (
                  <div className="mt-1.5 flex items-center gap-2 font-medium">
                    <User className="h-4 w-4 text-muted-foreground" />
                    <span>{testimonial.name}</span>
                  </div>
                )}
              </div>
              <div>
                <Label htmlFor="role">Poste / Entreprise</Label>
                {isEditing ? (
                  <Input
                    id="role"
                    value={form.role}
                    onChange={(event) => onChangeForm({ ...form, role: event.target.value })}
                    className="mt-1.5"
                  />
                ) : (
                  <div className="mt-1.5 flex items-center gap-2 text-muted-foreground">
                    <Briefcase className="h-4 w-4" />
                    <span>{testimonial.role || "Non spécifié"}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="space-y-6 lg:col-span-1">
        <div className="rounded-2xl border bg-card p-6 shadow-sm text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary text-xl font-bold">
            {currentName
              ? currentName
                  .split(" ")
                  .map((namePart) => namePart[0])
                  .slice(0, 2)
                  .join("")
              : "??"}
          </div>
          <div className="mt-4 flex justify-center gap-1">
            {Array.from({ length: 5 }).map((_, index) => (
              <Star
                key={index}
                className={`h-5 w-5 ${
                  index < currentRating
                    ? "fill-amber-400 text-amber-400"
                    : "text-muted border-muted fill-muted/20"
                }`}
              />
            ))}
          </div>
        </div>
        <div className="rounded-2xl border bg-card p-6 shadow-sm">
          <div className="flex items-center gap-2 border-b pb-3 mb-4">
            <Layers className="h-4 w-4 text-primary" />
            <h3 className="font-display text-sm font-semibold">Paramètres</h3>
          </div>
          <div className="space-y-4 text-sm">
            <div className="flex items-center justify-between rounded-xl border p-3">
              <Label
                htmlFor="featured"
                className="flex items-center gap-2 cursor-pointer font-medium text-xs"
              >
                <Sparkles className="h-4 w-4 text-amber-500" />
                <span>Mettre en vedette</span>
              </Label>
              {isEditing ? (
                <Switch
                  id="featured"
                  checked={form.featured}
                  onCheckedChange={(featured) => onChangeForm({ ...form, featured })}
                />
              ) : (
                <span
                  className={`text-xs font-semibold px-2 py-0.5 rounded-full ${testimonial.featured ? "bg-amber-500/10 text-amber-600" : "bg-muted text-muted-foreground"}`}
                >
                  {testimonial.featured ? "Oui" : "Non"}
                </span>
              )}
            </div>
            {isEditing && (
              <div>
                <Label htmlFor="rating" className="text-xs text-muted-foreground">
                  Note (1 à 5)
                </Label>
                <Input
                  id="rating"
                  type="number"
                  min={1}
                  max={5}
                  value={form.rating}
                  onChange={(event) =>
                    onChangeForm({
                      ...form,
                      rating: Math.min(5, Math.max(1, Number(event.target.value))),
                    })
                  }
                  className="mt-1 text-sm"
                />
              </div>
            )}
          </div>
        </div>
        <div className="rounded-2xl border bg-card p-6 shadow-sm">
          <div className="flex items-center gap-2 border-b pb-3 mb-4">
            <Calendar className="h-4 w-4 text-primary" />
            <h3 className="font-display text-sm font-semibold">Métadonnées</h3>
          </div>
          <div className="space-y-3 text-xs text-muted-foreground">
            <div className="flex justify-between">
              <span>Créé le</span>
              <span className="font-medium text-foreground">
                {new Date(testimonial.createdAt).toLocaleDateString("fr-FR", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Modifié le</span>
              <span className="font-medium text-foreground">
                {new Date(testimonial.updatedAt).toLocaleDateString("fr-FR", {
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
