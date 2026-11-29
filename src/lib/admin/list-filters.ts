import { useLocation, useNavigate, useSearch } from "@tanstack/react-router";

export type AdminListFilterValue = string | number | boolean | undefined;

export interface AdminListFilterField {
  name: string;
  label: string;
  type?: "text" | "boolean" | "date";
  placeholder?: string;
}

interface AdminListFilterConfig {
  resourceKey: string;
  queryKey?: readonly string[];
  defaultPerPage?: number;
  pageSizeParam?: "perPage" | "per_page";
  supportsPagination?: boolean;
  fields: AdminListFilterField[];
}

const ADMIN_LIST_FILTERS: Record<string, AdminListFilterConfig> = {
  "/announces": {
    resourceKey: "announcements",
    fields: [
      { name: "type", label: "Type" },
      { name: "is_enabled", label: "Activée", type: "boolean" },
      { name: "query", label: "Recherche", placeholder: "Titre ou contenu…" },
    ],
  },
  "/appointments/liste": {
    resourceKey: "appointments",
    fields: [
      { name: "status", label: "Statut" },
      { name: "mode", label: "Mode" },
      { name: "query", label: "Recherche", placeholder: "Nom, email ou sujet…" },
    ],
  },
  "/articles": {
    resourceKey: "articles",
    fields: [
      { name: "category", label: "Catégorie" },
      { name: "sortBy", label: "Trier par" },
      { name: "sortDir", label: "Ordre" },
      { name: "query", label: "Recherche", placeholder: "Titre, extrait ou auteur…" },
    ],
  },
  "/articlefeedback/unique": {
    resourceKey: "article-feedback",
    fields: [
      { name: "article_key", label: "Article" },
      { name: "vote", label: "Vote" },
      { name: "query", label: "Recherche" },
    ],
  },
  "/articlefeedback/group": {
    resourceKey: "article-feedback-groups",
    queryKey: ["article-feedback-groups", "admin-list"],
    fields: [{ name: "query", label: "Recherche", placeholder: "Clé d'article…" }],
  },
  "/categories": {
    resourceKey: "categories",
    fields: [
      { name: "context", label: "Contexte" },
      { name: "query", label: "Recherche", placeholder: "Nom de catégorie…" },
    ],
  },
  "/ecosystem": {
    resourceKey: "ecosystem-sites",
    fields: [
      { name: "category", label: "Catégorie" },
      { name: "status", label: "Statut" },
      { name: "query", label: "Recherche" },
    ],
  },
  "/faqs": {
    resourceKey: "faqs",
    fields: [
      { name: "category", label: "Catégorie" },
      { name: "query", label: "Recherche", placeholder: "Question ou réponse…" },
    ],
  },
  "/internships": {
    resourceKey: "internship-requests",
    fields: [
      { name: "status", label: "Statut" },
      { name: "query", label: "Recherche" },
    ],
  },
  "/jobs/applications": {
    resourceKey: "job-applications",
    fields: [
      { name: "job_offer_id", label: "Offre d'emploi" },
      { name: "status", label: "Statut" },
      { name: "query", label: "Recherche", placeholder: "Nom, email ou poste…" },
    ],
  },
  "/jobs/offers": {
    resourceKey: "job-offers",
    fields: [
      { name: "status", label: "Statut" },
      { name: "query", label: "Recherche", placeholder: "Titre de l'offre…" },
    ],
  },
  "/members/admins": {
    resourceKey: "admins",
    fields: [
      { name: "blocked", label: "Compte bloqué", type: "boolean" },
      { name: "query", label: "Recherche" },
    ],
  },
  "/members/instructors": {
    resourceKey: "instructors",
    fields: [
      { name: "blocked", label: "Compte bloqué", type: "boolean" },
      { name: "category_id", label: "ID catégorie" },
      { name: "training_id", label: "ID formation" },
      { name: "query", label: "Recherche" },
    ],
  },
  "/members/students": {
    resourceKey: "students",
    fields: [
      { name: "blocked", label: "Compte bloqué", type: "boolean" },
      { name: "query", label: "Recherche" },
    ],
  },
  "/members/users": {
    resourceKey: "users",
    fields: [
      { name: "blocked", label: "Compte bloqué", type: "boolean" },
      { name: "query", label: "Recherche" },
    ],
  },
  "/messages": {
    resourceKey: "contacts",
    fields: [
      { name: "status", label: "Statut" },
      { name: "query", label: "Recherche", placeholder: "Nom, email ou message…" },
    ],
  },
  "/notifications": {
    resourceKey: "notifications",
    queryKey: ["notifications", "list"],
    defaultPerPage: 20,
    fields: [
      { name: "category", label: "Catégorie" },
      { name: "unreadOnly", label: "Non lues uniquement", type: "boolean" },
    ],
  },
  "/newsletter/subscribers": {
    resourceKey: "newsletter-subscribers",
    fields: [
      { name: "source", label: "Source" },
      { name: "status", label: "Statut" },
      { name: "category", label: "Catégorie" },
      { name: "query", label: "Recherche", placeholder: "Nom ou email…" },
    ],
  },
  "/newsletter/campaigns": {
    resourceKey: "newsletter-campaigns",
    defaultPerPage: 10,
    fields: [],
  },
  "/projects": {
    resourceKey: "projects",
    fields: [
      { name: "category", label: "Catégorie" },
      { name: "sortBy", label: "Trier par" },
      { name: "sortDir", label: "Ordre" },
      { name: "query", label: "Recherche" },
    ],
  },
  "/reports/site": {
    resourceKey: "reports",
    fields: [
      { name: "status", label: "Statut" },
      { name: "reportable_type", label: "Type de contenu" },
      { name: "query", label: "Recherche", placeholder: "Message du signalement…" },
    ],
  },
  "/reports/ethical": {
    resourceKey: "ethical-reports",
    defaultPerPage: 10,
    fields: [
      { name: "status", label: "Statut" },
      { name: "category", label: "Catégorie" },
      { name: "query", label: "Recherche", placeholder: "Code de suivi, faits ou personnes…" },
    ],
  },
  "/ressources": {
    resourceKey: "resources",
    fields: [
      { name: "category", label: "Catégorie" },
      { name: "isActive", label: "Actif", type: "boolean" },
      { name: "query", label: "Recherche" },
    ],
  },
  "/reviews/forms": {
    resourceKey: "review-forms",
    fields: [
      { name: "status", label: "Statut" },
      { name: "query", label: "Recherche", placeholder: "Titre du formulaire…" },
    ],
  },
  "/reviews/invites": {
    resourceKey: "review-invitations",
    fields: [
      { name: "project_id", label: "ID projet" },
      { name: "review_form_id", label: "ID formulaire" },
      { name: "status", label: "Statut" },
      { name: "query", label: "Recherche" },
    ],
  },
  "/reviews/responses": {
    resourceKey: "review-responses",
    fields: [
      { name: "review_form_id", label: "ID formulaire" },
      { name: "project_id", label: "ID projet" },
      { name: "publication_status", label: "Statut de publication" },
      { name: "allow_publication", label: "Publication autorisée", type: "boolean" },
    ],
  },
  "/services": {
    resourceKey: "services",
    fields: [
      { name: "category", label: "Catégorie" },
      { name: "sortBy", label: "Trier par" },
      { name: "sortDir", label: "Ordre" },
      { name: "query", label: "Recherche", placeholder: "Titre ou description…" },
    ],
  },
  "/community/posts": {
    resourceKey: "community-posts",
    queryKey: ["community", "posts", "list"],
    defaultPerPage: 12,
    fields: [
      { name: "scope", label: "Portée" },
      { name: "categoryId", label: "ID catégorie" },
      { name: "type", label: "Type" },
      { name: "authorRole", label: "Rôle auteur" },
      { name: "status", label: "Statut" },
      { name: "mine", label: "Mes publications", type: "boolean" },
      { name: "pinned", label: "Épinglées", type: "boolean" },
      { name: "unanswered", label: "Questions sans réponse", type: "boolean" },
      { name: "query", label: "Recherche" },
      { name: "sort", label: "Tri" },
    ],
  },
  "/community/reports": {
    resourceKey: "community-reports",
    queryKey: ["community", "admin", "reports"],
    defaultPerPage: 12,
    fields: [
      { name: "status", label: "Statut" },
      { name: "level", label: "Niveau" },
      { name: "reason", label: "Motif" },
      { name: "targetType", label: "Type de contenu" },
      { name: "trainingId", label: "ID formation" },
    ],
  },
  "/trainings/reviews": {
    resourceKey: "content-reviews",
    queryKey: ["content-reviews", "pending"],
    defaultPerPage: 15,
    pageSizeParam: "per_page",
    fields: [
      { name: "query", label: "Recherche" },
      { name: "sort_by", label: "Trier par" },
      { name: "sort_order", label: "Ordre" },
    ],
  },
  "/trainings/sessions": {
    resourceKey: "training-sessions",
    queryKey: ["trainings", "sessions", "list"],
    defaultPerPage: 12,
    fields: [
      { name: "trainingId", label: "ID formation" },
      { name: "status", label: "Statut" },
      { name: "modality", label: "Modalité" },
      { name: "upcoming", label: "À venir", type: "boolean" },
      { name: "awaitingReview", label: "Examen en attente", type: "boolean" },
      { name: "from", label: "Depuis", type: "date" },
      { name: "to", label: "Jusqu'au", type: "date" },
      { name: "query", label: "Recherche" },
    ],
  },
  "/payments/transactions": {
    resourceKey: "fedapay-transactions",
    queryKey: ["fedapay", "transactions", "list"],
    defaultPerPage: 12,
    fields: [],
  },
  "/payments/customers": {
    resourceKey: "fedapay-customers",
    queryKey: ["fedapay", "customers", "list"],
    defaultPerPage: 12,
    fields: [],
  },
  "/shortlinks": {
    resourceKey: "shortlinks",
    fields: [
      { name: "category", label: "Catégorie" },
      { name: "sortBy", label: "Trier par" },
      { name: "sortDir", label: "Ordre" },
      { name: "query", label: "Recherche" },
    ],
  },
  "/stats": {
    resourceKey: "stats",
    supportsPagination: false,
    fields: [],
  },
  "/testimonials": {
    resourceKey: "testimonials",
    fields: [{ name: "query", label: "Recherche" }],
  },
  "/waitlist": {
    resourceKey: "waitlist",
    defaultPerPage: 10,
    fields: [
      { name: "platform_name", label: "Plateforme" },
      { name: "query", label: "Recherche", placeholder: "Email ou plateforme…" },
    ],
  },
  "/trainings/catalogs": {
    resourceKey: "trainings",
    fields: [
      { name: "category", label: "Thème" },
      { name: "level", label: "Niveau" },
      { name: "has_seat_limit", label: "Places limitées", type: "boolean" },
      { name: "availableOnly", label: "Places disponibles", type: "boolean" },
      { name: "query", label: "Recherche", placeholder: "Titre ou description…" },
    ],
  },
  "/trainings/registrations": {
    resourceKey: "training-registrations",
    fields: [
      { name: "training_id", label: "ID formation" },
      { name: "status", label: "Statut" },
      { name: "query", label: "Recherche" },
    ],
  },
  "/trainings/payments": {
    resourceKey: "training-payments",
    queryKey: ["trainings", "payments", "list"],
    defaultPerPage: 12,
    fields: [
      { name: "enrollmentId", label: "ID inscription" },
      { name: "trainingId", label: "ID formation" },
      { name: "studentId", label: "ID apprenant" },
      { name: "method", label: "Moyen de paiement" },
      { name: "from", label: "Depuis", type: "date" },
      { name: "to", label: "Jusqu'au", type: "date" },
      { name: "query", label: "Recherche", placeholder: "Référence, nom ou email…" },
    ],
  },
};

function currentPathConfig(pathname: string): AdminListFilterConfig | undefined {
  const path = pathname.replace(/\/+$/, "").toLowerCase() || "/";
  return ADMIN_LIST_FILTERS[path];
}

function positiveInteger(value: unknown): number | undefined {
  const parsed = typeof value === "number" ? value : Number(value);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : undefined;
}

export function getAdminListString(
  search: Record<string, unknown>,
  key: string,
  fallback = "",
): string {
  return typeof search[key] === "string" ? search[key] : fallback;
}

export function getAdminListBoolean(search: Record<string, unknown>, key: string): boolean {
  return search[key] === true || search[key] === "true" || search[key] === "1";
}

export function getAdminListPage(
  search: Record<string, unknown>,
  key: string,
  fallback = 1,
): number {
  return positiveInteger(search[key]) ?? fallback;
}

export function useAdminListFilters(resourceKey?: string) {
  const { pathname } = useLocation();
  const search = useSearch({ strict: false }) as Record<string, unknown>;
  const navigate = useNavigate();
  const config = currentPathConfig(pathname);
  const matchesConfig = !!config && (!resourceKey || config.resourceKey === resourceKey);
  const fields = matchesConfig ? config.fields : [];

  const filterParams = Object.fromEntries(
    fields
      .map(({ name }) => [name, search[name]] as const)
      .filter(
        (entry): entry is readonly [string, string | number | boolean] =>
          (typeof entry[1] === "string" && entry[1] !== "") ||
          typeof entry[1] === "number" ||
          typeof entry[1] === "boolean",
      ),
  );
  const page = positiveInteger(search.page) ?? 1;
  const pageSizeParam = config?.pageSizeParam ?? "perPage";
  const perPage = positiveInteger(search[pageSizeParam]) ?? config?.defaultPerPage ?? 10;
  const supportsPagination = matchesConfig && config.supportsPagination !== false;
  const params = {
    ...filterParams,
    ...(supportsPagination ? { page, [pageSizeParam]: perPage } : {}),
  };

  const update = (changes: Record<string, AdminListFilterValue>) => {
    navigate({
      search: ((previous: Record<string, unknown>) => {
        const next: Record<string, unknown> = {
          ...previous,
          ...changes,
          page: changes.page ?? 1,
          ...(supportsPagination
            ? {
                [pageSizeParam]:
                  changes[pageSizeParam] ?? search[pageSizeParam] ?? config.defaultPerPage ?? 10,
              }
            : {}),
        };
        for (const [key, value] of Object.entries(changes)) {
          if (value === undefined || value === "") delete next[key];
        }
        return next;
      }) as never,
      replace: true,
    });
  };

  return {
    fields,
    params,
    resourceKey: matchesConfig ? config.resourceKey : undefined,
    queryKey: matchesConfig ? (config.queryKey ?? [config.resourceKey, "admin-list"]) : undefined,
    values: search,
    update,
    supportsQuery: fields.some((field) => field.name === "query"),
  };
}
