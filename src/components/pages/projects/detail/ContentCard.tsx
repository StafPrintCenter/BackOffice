import { FolderCog, Globe, Lock } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { APIAdminProject, AdminProjectPayload } from "@/data/projects";

interface Props {
  project: APIAdminProject;
  categoryName: string;
  categoryColorClass: string;
  isEditing: boolean;
  form: AdminProjectPayload;
  onChangeForm: (form: AdminProjectPayload) => void;
}

export function ProjectContentCard({
  project,
  categoryName,
  categoryColorClass,
  isEditing,
  form,
  onChangeForm,
}: Props) {
  const isPublic = isEditing ? form.is_public : project.isPublic;

  return (
    <>
      <div className="mb-8">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${categoryColorClass}`}>
            <FolderCog className="h-3.5 w-3.5 mr-1 opacity-70" />{categoryName}
          </span>
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${isPublic ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-400" : "bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-400"}`}>
            {isPublic ? <><Globe className="h-3.5 w-3.5 mr-1" /> Public</> : <><Lock className="h-3.5 w-3.5 mr-1" /> Privé</>}
          </span>
        </div>
        {isEditing ? (
          <Input value={form.title} onChange={(event) => onChangeForm({ ...form, title: event.target.value })} className="text-2xl font-bold md:text-3xl font-display max-w-2xl" placeholder="Titre du projet" />
        ) : <h1 className="font-display text-3xl font-bold tracking-tight md:text-4xl">{project.title}</h1>}
      </div>
      <div className="group relative overflow-hidden rounded-2xl border bg-card shadow-sm">
        <img src={isEditing ? form.cover : project.cover} alt={project.title} className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-[1.01]" />
        {isEditing && (
          <div className="p-4 border-t bg-muted/40">
            <Label className="text-xs font-medium text-muted-foreground flex items-center mb-1.5">URL de l'image de couverture</Label>
            <Input value={form.cover} onChange={(event) => onChangeForm({ ...form, cover: event.target.value })} placeholder="https://images.unsplash.com/..." />
          </div>
        )}
      </div>
    </>
  );
}
