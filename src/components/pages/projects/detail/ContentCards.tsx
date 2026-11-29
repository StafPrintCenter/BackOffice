import { Calendar, FolderCog, Globe, Image as ImageIcon, Lock, User } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { APIAdminCategory } from "@/data/categories";
import type { APIAdminProject, AdminProjectPayload } from "@/data/projects";

interface ProjectContentCardsProps {
  project: APIAdminProject;
  categories: APIAdminCategory[];
  categoryName: string;
  categoryColorClass: string;
  isEditing: boolean;
  form: AdminProjectPayload;
  onChangeForm: (form: AdminProjectPayload) => void;
}

export function ProjectContentCards({
  project,
  categories,
  categoryName,
  categoryColorClass,
  isEditing,
  form,
  onChangeForm,
}: ProjectContentCardsProps) {
  const isPublic = isEditing ? form.is_public : project.isPublic;

  return (
    <>
      <div className="mb-8">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span
            className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${categoryColorClass}`}
          >
            <FolderCog className="h-3.5 w-3.5 mr-1 opacity-70" />
            {categoryName}
          </span>
          <span
            className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
              isPublic
                ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-400"
                : "bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-400"
            }`}
          >
            {isPublic ? (
              <>
                <Globe className="h-3.5 w-3.5 mr-1" /> Public
              </>
            ) : (
              <>
                <Lock className="h-3.5 w-3.5 mr-1" /> Privé
              </>
            )}
          </span>
        </div>
        {isEditing ? (
          <Input
            value={form.title}
            onChange={(event) => onChangeForm({ ...form, title: event.target.value })}
            className="text-2xl font-bold md:text-3xl font-display max-w-2xl"
            placeholder="Titre du projet"
          />
        ) : (
          <h1 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
            {project.title}
          </h1>
        )}
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div className="group relative overflow-hidden rounded-2xl border bg-card shadow-sm">
            <img
              src={isEditing ? form.cover : project.cover}
              alt={project.title}
              className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-[1.01]"
            />
            {isEditing && (
              <div className="p-4 border-t bg-muted/40">
                <Label className="text-xs font-medium text-muted-foreground flex items-center mb-1.5">
                  <ImageIcon className="h-3.5 w-3.5 mr-1" /> URL de l'image de couverture
                </Label>
                <Input
                  value={form.cover}
                  onChange={(event) => onChangeForm({ ...form, cover: event.target.value })}
                  placeholder="https://images.unsplash.com/..."
                />
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border bg-card p-6 shadow-sm">
            <h2 className="text-base font-semibold mb-4">À propos du projet</h2>
            {isEditing ? (
              <Textarea
                rows={8}
                value={form.description}
                onChange={(event) => onChangeForm({ ...form, description: event.target.value })}
                className="leading-relaxed"
                placeholder="Description détaillée du projet..."
              />
            ) : (
              <p className="text-sm leading-relaxed text-muted-foreground whitespace-pre-line">
                {project.description || "Aucune description fournie."}
              </p>
            )}
          </div>

          <div className="rounded-2xl border bg-card p-6 shadow-sm space-y-5">
            <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider">
              Informations clés
            </h3>
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-primary/10 text-primary shrink-0">
                  <User className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-muted-foreground">Client</div>
                  {isEditing ? (
                    <Input
                      value={form.client}
                      onChange={(event) => onChangeForm({ ...form, client: event.target.value })}
                      className="mt-1 h-8 text-xs"
                    />
                  ) : (
                    <div className="font-medium text-foreground truncate">{project.client}</div>
                  )}
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-primary/10 text-primary shrink-0">
                  <FolderCog className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-muted-foreground">Catégorie</div>
                  {isEditing ? (
                    <select
                      value={form.category_id}
                      onChange={(event) =>
                        onChangeForm({ ...form, category_id: event.target.value })
                      }
                      className="mt-1 w-full rounded-md border border-input bg-background px-2 py-1 text-xs"
                    >
                      <option value="">- Choisir -</option>
                      {categories.map((category) => (
                        <option key={category.id} value={category.id}>
                          {category.name}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <div className="font-medium text-foreground">{categoryName}</div>
                  )}
                </div>
              </div>
              {project.createdAt && (
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary shrink-0">
                    <Calendar className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">Créé le</div>
                    <div className="font-medium text-foreground">
                      {new Date(project.createdAt).toLocaleDateString("fr-FR", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>
            <hr className="my-4 border-border" />
            <div>
              <div className="text-xs font-medium text-muted-foreground mb-2">
                Visibilité sur le site
              </div>
              {isEditing ? (
                <label className="flex items-center justify-between p-3 rounded-xl border bg-muted/30 cursor-pointer hover:bg-muted/50 transition-colors">
                  <span className="text-xs font-medium">Projet public</span>
                  <input
                    type="checkbox"
                    checked={form.is_public}
                    onChange={(event) => onChangeForm({ ...form, is_public: event.target.checked })}
                    className="h-4 w-4 rounded accent-primary cursor-pointer"
                  />
                </label>
              ) : (
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  {project.isPublic ? (
                    <>
                      <Globe className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                      <span>Visible dans le portfolio public</span>
                    </>
                  ) : (
                    <>
                      <Lock className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                      <span>Masqué du public</span>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
