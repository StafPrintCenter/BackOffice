import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ResourceFormFields, EMPTY_RESOURCE_FORM, type ResourceFormValues } from "./FormFields";
import { adminResourcePayloadSchema } from "@/data/resources";
import type { AdminResourcePayload, APIAdminResource } from "@/data/resources";
import {
  useAdminResourceDetail,
  useCreateAdminResource,
  useUpdateAdminResource,
} from "@/stores/useResourcesStore";

interface ResourceCreateModalProps {
  open: boolean;
  resourceId?: string;
  onOpenChange: (open: boolean) => void;
}

function toPayload(form: ResourceFormValues): AdminResourcePayload {
  return {
    slug: form.slug.trim() || undefined,
    cover: form.cover.trim() || null,
    title: form.title,
    category: form.category,
    price: Number(form.price),
    originalPrice: form.originalPrice ? Number(form.originalPrice) : null,
    status: form.status.trim() || undefined,
    short: form.short,
    description: form.description,
    format: form.format,
    meta: form.meta,
    includes: form.includes.map((item) => item.trim()).filter(Boolean),
    outcomes: form.outcomes.map((item) => item.trim()).filter(Boolean),
    audience: form.audience,
    requirements: form.requirements.map((item) => item.trim()).filter(Boolean),
    license: form.license,
    file: form.file ?? undefined,
  };
}

function resourceToForm(resource: APIAdminResource): ResourceFormValues {
  return {
    slug: resource.slug,
    cover: resource.cover ?? "",
    title: resource.title,
    category: resource.category,
    price: String(resource.price),
    originalPrice: resource.originalPrice === null ? "" : String(resource.originalPrice),
    status: resource.status ?? "",
    short: resource.short,
    description: resource.description ?? "",
    format: resource.format,
    meta: resource.meta,
    includes: resource.includes?.length ? resource.includes : [""],
    outcomes: resource.outcomes?.length ? resource.outcomes : [""],
    audience: resource.audience ?? "",
    requirements: resource.requirements?.length ? resource.requirements : [""],
    license: resource.license ?? "",
    file: null,
  };
}

export function ResourceCreateModal({ open, resourceId, onOpenChange }: ResourceCreateModalProps) {
  const createMutation = useCreateAdminResource();
  const updateMutation = useUpdateAdminResource();
  const { item: resource, isLoading: isLoadingResource, isError } = useAdminResourceDetail(resourceId);
  const [form, setForm] = useState<ResourceFormValues>(EMPTY_RESOURCE_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    setForm(resource ? resourceToForm(resource) : EMPTY_RESOURCE_FORM);
    setErrors({});
  }, [open, resource, resourceId]);

  const submit = () => {
    const payload = toPayload(form);
    const parsed = adminResourcePayloadSchema.safeParse(payload);
    const nextErrors: Record<string, string> = {};
    if (!parsed.success) {
      parsed.error.issues.forEach((issue) => {
        nextErrors[String(issue.path[0])] = issue.message;
      });
    }
    if (!resourceId && !form.file) {
      nextErrors.file = "Le fichier est requis.";
    }
    if (!parsed.success || Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const callbacks = {
      onSuccess: () => {
        toast.success(resourceId ? "Ressource modifiée" : "Ressource créée");
        onOpenChange(false);
      },
      onError: (error: Error) =>
        toast.error(error instanceof Error ? error.message : "Erreur lors de l'enregistrement"),
    };
    if (resourceId) {
      updateMutation.mutate({ id: resourceId, payload: parsed.data }, callbacks);
    } else {
      createMutation.mutate(parsed.data, callbacks);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto">
        <DialogHeader><DialogTitle>{resourceId ? "Modifier la ressource" : "Nouvelle ressource"}</DialogTitle></DialogHeader>
        {resourceId && isLoadingResource ? (
          <div className="py-12 text-center text-sm text-muted-foreground">Chargement de la ressource...</div>
        ) : resourceId && (isError || !resource) ? (
          <div className="py-12 text-center text-sm text-destructive">
            Impossible de charger les détails de cette ressource.
          </div>
        ) : (
          <ResourceFormFields
            form={form}
            onChange={setForm}
            errors={errors}
            fileRequired={!resourceId}
            currentFileName={resource?.downloadFileName}
            disabled={createMutation.isPending || updateMutation.isPending}
          />
        )}
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Annuler</Button>
          <Button
            onClick={submit}
            disabled={
              createMutation.isPending ||
              updateMutation.isPending ||
              (Boolean(resourceId) && (isLoadingResource || isError || !resource))
            }
          >
            {createMutation.isPending || updateMutation.isPending
              ? "Enregistrement..."
              : resourceId ? "Enregistrer" : "Créer"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
