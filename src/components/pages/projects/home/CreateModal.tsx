import { useEffect, useState } from "react";
import { z } from "zod";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import type { APIAdminCategory } from "@/data/categories";
import type { APIAdminProject, AdminProjectPayload } from "@/data/projects";

const schema = z.object({
  title: z.string().trim().min(2, "Le titre doit faire au moins 2 caractères").max(120),
  category_id: z.string().trim().min(1, "Choisissez une catégorie"),
  client: z.string().trim().min(1, "Le client est requis").max(100),
  cover: z.string().trim().url("URL image invalide"),
  description: z.string().trim().min(10, "La description doit faire au moins 10 caractères").max(2000),
  is_public: z.boolean(),
});

type FormValues = z.infer<typeof schema>;

const empty: FormValues = {
  title: "",
  category_id: "",
  client: "",
  cover: "",
  description: "",
  is_public: true,
};

interface ProjectCreateModalProps {
  open: boolean;
  project?: APIAdminProject;
  categories: APIAdminCategory[];
  isPending: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (payload: AdminProjectPayload) => void;
}

export function ProjectCreateModal({
  open,
  project,
  categories,
  isPending,
  onOpenChange,
  onSubmit,
}: ProjectCreateModalProps) {
  const [form, setForm] = useState<FormValues>(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    setForm(project ? {
      title: project.title,
      category_id: project.categoryId,
      client: project.client,
      cover: project.cover,
      description: project.description,
      is_public: project.isPublic,
    } : empty);
    setErrors({});
  }, [open, project]);

  const submit = () => {
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      parsed.error.issues.forEach((issue) => {
        nextErrors[String(issue.path[0])] = issue.message;
      });
      setErrors(nextErrors);
      return;
    }

    onSubmit(parsed.data);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>{project ? "Modifier le projet" : "Nouveau projet"}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div>
            <Label>Titre</Label>
            <Input value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} />
            {errors.title && <p className="text-xs text-destructive mt-1">{errors.title}</p>}
          </div>
          <div>
            <Label>Catégorie</Label>
            <select
              value={form.category_id}
              onChange={(event) => setForm({ ...form, category_id: event.target.value })}
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            >
              <option value="">- Choisir -</option>
              {categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
            </select>
            {errors.category_id && <p className="text-xs text-destructive mt-1">{errors.category_id}</p>}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label>Client</Label>
              <Input value={form.client} onChange={(event) => setForm({ ...form, client: event.target.value })} />
              {errors.client && <p className="text-xs text-destructive mt-1">{errors.client}</p>}
            </div>
            <div>
              <Label>Image de couverture (URL)</Label>
              <Input value={form.cover} onChange={(event) => setForm({ ...form, cover: event.target.value })} />
              {errors.cover && <p className="text-xs text-destructive mt-1">{errors.cover}</p>}
            </div>
          </div>
          <div>
            <Label>Description</Label>
            <Textarea rows={5} value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} />
            {errors.description && <p className="text-xs text-destructive mt-1">{errors.description}</p>}
          </div>
          <div className="flex items-center justify-between rounded-lg border p-3">
            <Label className="cursor-pointer">Projet public</Label>
            <Switch checked={form.is_public} onCheckedChange={(value) => setForm({ ...form, is_public: value })} />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Annuler</Button>
          <Button onClick={submit} disabled={isPending}>{project ? "Enregistrer" : "Créer"}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
