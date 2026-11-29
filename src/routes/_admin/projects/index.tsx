import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { getApiErrorMessage } from "@/lib/api/error";
import { z } from "zod";
import { PageHeader, ConfirmDelete, DataTable } from "@/components/site";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { useAdminProjectsList, useCreateAdminProject, useDeleteAdminProject } from "@/stores/useProjectsStore";
import { useAdminCategoriesList } from "@/stores/useCategoriesStore";
import type { APIAdminProject, AdminProjectPayload } from "@/data/projects";
import { SITE } from "@/data/site";

export const Route = createFileRoute("/_admin/projects/")({
  head: () => ({
    meta: [
      { title: `Projets | ${SITE.name}` },
      { name: "robots", content: "noindex" }]
  }),
  component: AdminProjects,
});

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
  is_public: true
};

function AdminProjects() {
  const navigate = useNavigate();
  const { items, isLoading } = useAdminProjectsList({ perPage: 100 });
  const { items: categories } = useAdminCategoriesList({ perPage: 100, context: "project" });

  const createMutation = useCreateAdminProject();
  const removeMutation = useDeleteAdminProject();

  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<FormValues>(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [toDelete, setToDelete] = useState<APIAdminProject | null>(null);

  const openCreate = () => { setForm(empty); setErrors({}); setOpen(true); };

  const submit = () => {
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      parsed.error.issues.forEach((i) => { errs[i.path[0] as string] = i.message; });
      setErrors(errs);
      return;
    }
    createMutation.mutate(parsed.data as AdminProjectPayload, {
      onSuccess: () => { toast.success("Projet créé"); setOpen(false); },
      onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la création")),
    });
  };

  return (
    <>
      <PageHeader title="Projets" description="Portfolio du site." />
      <DataTable<APIAdminProject>
        data={items}
        isLoading={isLoading}
        searchKeys={["title", "category", "client"]}
        createLabel="Nouveau projet"
        filterOptions={{
          category: categories.map((category) => ({
            value: category.slug,
            label: category.name,
          })),
        }}
        onCreate={openCreate}
        onView={(r) => navigate({ to: "/projects/$id", params: { id: r.id } })}
        onEdit={(r) => navigate({ to: "/projects/$id", params: { id: r.id } })}
        onDelete={(r) => setToDelete(r)}
        columns={[
          { key: "cover", label: "", render: (r) => <img src={r.cover} alt="" className="h-10 w-14 rounded object-cover" /> },
          { key: "title", label: "Titre", render: (r) => <div className="font-medium">{r.title}</div> },
          {
            key: "category",
            label: "Catégorie",
            render: (r) => {
              const match = categories.find(
                (c) => c.id === r.categoryId || c.name.toLowerCase() === (typeof r.category === 'string' ? r.category.toLowerCase() : '')
              );

              const colorClass = match?.colorClass || "bg-slate-100 text-slate-700";
              const categoryName = typeof r.category === "string" ? r.category : match?.name || "Sans catégorie";

              return (
                <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${colorClass}`}>
                  {categoryName}
                </span>
              );
            },
          },
          { key: "client", label: "Client" },
          {
            key: "isPublic",
            label: "Visibilité",
            render: (r) => (
              <span
                className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${r.isPublic
                  ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-400"
                  : "bg-amber-100 text-amber-800 dark:bg-amber-950/50 dark:text-amber-400"
                  }`}
              >
                {r.isPublic ? "Public" : "Privé"}
              </span>
            ),
          },
        ]}
      />

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader><DialogTitle>Nouveau projet</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Titre</Label>
              <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
              {errors.title && <p className="text-xs text-destructive mt-1">{errors.title}</p>}
            </div>
            <div>
              <Label>Catégorie</Label>
              <select
                value={form.category_id}
                onChange={(e) => setForm({ ...form, category_id: e.target.value })}
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                <option value="">- Choisir -</option>
                {categories.map((c) => (<option key={c.id} value={c.id}>{c.name}</option>))}
              </select>
              {errors.category_id && <p className="text-xs text-destructive mt-1">{errors.category_id}</p>}
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label>Client</Label>
                <Input value={form.client} onChange={(e) => setForm({ ...form, client: e.target.value })} />
                {errors.client && <p className="text-xs text-destructive mt-1">{errors.client}</p>}
              </div>
              <div>
                <Label>Image de couverture (URL)</Label>
                <Input value={form.cover} onChange={(e) => setForm({ ...form, cover: e.target.value })} />
                {errors.cover && <p className="text-xs text-destructive mt-1">{errors.cover}</p>}
              </div>
            </div>
            <div>
              <Label>Description</Label>
              <Textarea rows={5} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
              {errors.description && <p className="text-xs text-destructive mt-1">{errors.description}</p>}
            </div>
            <div className="flex items-center justify-between rounded-lg border p-3">
              <Label className="cursor-pointer">Projet public</Label>
              <Switch
                checked={form.is_public}
                onCheckedChange={(v) => setForm({ ...form, is_public: v })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>Annuler</Button>
            <Button onClick={submit} disabled={createMutation.isPending}>Créer</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <ConfirmDelete
        open={!!toDelete}
        onOpenChange={(v) => !v && setToDelete(null)}
        onConfirm={() => {
          if (!toDelete) return;
          removeMutation.mutate(toDelete.id, {
            onSuccess: () => { toast.success("Projet supprimé"); setToDelete(null); },
            onError: (error) => toast.error(getApiErrorMessage(error, "Erreur lors de la suppression")),
          });
        }}
        title={`Supprimer "${toDelete?.title}" ?`}
      />
    </>
  );
}