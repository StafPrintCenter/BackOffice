import { Calendar, FolderCog, Globe, Lock, User } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { APIAdminCategory } from "@/data/categories";
import type { APIAdminProject, AdminProjectPayload } from "@/data/projects";

interface Props {
  project: APIAdminProject;
  categories: APIAdminCategory[];
  categoryName: string;
  isEditing: boolean;
  form: AdminProjectPayload;
  onChangeForm: (form: AdminProjectPayload) => void;
}

export function ProjectSidebarCards({
  project,
  categories,
  categoryName,
  isEditing,
  form,
  onChangeForm,
}: Props) {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl border bg-card p-6 shadow-sm">
        <h2 className="text-base font-semibold mb-4">À propos du projet</h2>
        {isEditing ? (
          <Textarea rows={8} value={form.description} onChange={(event) => onChangeForm({ ...form, description: event.target.value })} className="leading-relaxed" placeholder="Description détaillée du projet..." />
        ) : <p className="text-sm leading-relaxed text-muted-foreground whitespace-pre-line">{project.description || "Aucune description fournie."}</p>}
      </div>
      <div className="rounded-2xl border bg-card p-6 shadow-sm space-y-5">
        <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider">Informations clés</h3>
        <div className="space-y-4 text-sm">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-primary/10 text-primary shrink-0"><User className="h-4 w-4" /></div>
            <div className="flex-1 min-w-0">
              <div className="text-xs text-muted-foreground">Client</div>
              {isEditing ? <Input value={form.client} onChange={(event) => onChangeForm({ ...form, client: event.target.value })} className="mt-1 h-8 text-xs" /> : <div className="font-medium text-foreground truncate">{project.client}</div>}
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-primary/10 text-primary shrink-0"><FolderCog className="h-4 w-4" /></div>
            <div className="flex-1 min-w-0">
              <div className="text-xs text-muted-foreground">Catégorie</div>
              {isEditing ? (
                <select value={form.category_id} onChange={(event) => onChangeForm({ ...form, category_id: event.target.value })} className="mt-1 w-full rounded-md border border-input bg-background px-2 py-1 text-xs">
                  <option value="">- Choisir -</option>
                  {categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
                </select>
              ) : <div className="font-medium text-foreground">{categoryName}</div>}
            </div>
          </div>
          {project.createdAt && (
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-primary/10 text-primary shrink-0"><Calendar className="h-4 w-4" /></div>
              <div>
                <div className="text-xs text-muted-foreground">Créé le</div>
                <div className="font-medium text-foreground">{new Date(project.createdAt).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}</div>
              </div>
            </div>
          )}
        </div>
        <hr className="my-4 border-border" />
        <div>
          <div className="text-xs font-medium text-muted-foreground mb-2">Visibilité sur le site</div>
          {isEditing ? (
            <label className="flex items-center justify-between p-3 rounded-xl border bg-muted/30 cursor-pointer hover:bg-muted/50 transition-colors">
              <span className="text-xs font-medium">Projet public</span>
              <input type="checkbox" checked={form.is_public} onChange={(event) => onChangeForm({ ...form, is_public: event.target.checked })} className="h-4 w-4 rounded accent-primary cursor-pointer" />
            </label>
          ) : (
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              {project.isPublic ? <><Globe className="h-4 w-4 text-emerald-600 dark:text-emerald-400" /><span>Visible dans le portfolio public</span></> : <><Lock className="h-4 w-4 text-amber-600 dark:text-amber-400" /><span>Masqué du public</span></>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
