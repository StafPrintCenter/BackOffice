import type { AdminResourcePayload, APIAdminResource } from "@/data/resources";
import type { ResourceFormValues } from "../home/FormFields";

export function toResourceForm(resource: APIAdminResource): ResourceFormValues {
  return {
    slug: resource.slug ?? "",
    cover: resource.cover ?? "",
    title: resource.title ?? "",
    category: resource.category,
    price: String(resource.price ?? 0),
    originalPrice: resource.originalPrice == null ? "" : String(resource.originalPrice),
    status: resource.status ?? "",
    short: resource.short ?? "",
    description: resource.description ?? "",
    format: resource.format ?? "",
    meta: resource.meta ?? "",
    includes: resource.includes?.length ? resource.includes : [""],
    outcomes: resource.outcomes?.length ? resource.outcomes : [""],
    audience: resource.audience ?? "",
    requirements: resource.requirements?.length ? resource.requirements : [""],
    license: resource.license ?? "",
    file: null,
  };
}

export function toResourcePayload(form: ResourceFormValues): AdminResourcePayload {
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
