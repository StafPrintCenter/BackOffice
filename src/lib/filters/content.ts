import type { AdminListFilterConfig } from "./types";
import {
  ANNOUNCEMENT_TYPE_OPTIONS,
  ARTICLE_SORT_OPTIONS,
  ARTICLE_FEEDBACK_VOTE_OPTIONS,
  CATEGORY_CONTEXT_OPTIONS,
  NEWSLETTER_SOURCE_OPTIONS,
  NEWSLETTER_STATUS_OPTIONS,
  RESOURCE_CATEGORY_OPTIONS,
  SERVICE_CATEGORY_OPTIONS,
  SHORTLINK_CATEGORY_OPTIONS,
  SORT_DIRECTION_OPTIONS,
  CONTENT_SORT_OPTIONS,
  FAQ_SORT_OPTIONS,
  TESTIMONIAL_RATING_OPTIONS,
  TESTIMONIAL_SORT_OPTIONS,
  TRAINING_LEVEL_OPTIONS,
} from "./options";

export const contentListFilterConfigs: Record<string, AdminListFilterConfig> = {
  "/announces": {
    resourceKey: "announcements",
    fields: [
      { name: "type", label: "Type", type: "select", options: ANNOUNCEMENT_TYPE_OPTIONS },
      { name: "is_enabled", label: "Activée", type: "boolean" },
      { name: "query", label: "Recherche", placeholder: "Rechercher par titre ou contenu…" },
    ],
  },
  "/articles": {
    resourceKey: "articles",
    fields: [
      {
        name: "category",
        label: "Catégorie",
        type: "select",
      },
      { name: "sortBy", label: "Trier par", type: "select", options: ARTICLE_SORT_OPTIONS },
      { name: "sortDir", label: "Ordre", type: "select", options: SORT_DIRECTION_OPTIONS },
      { name: "query", label: "Recherche", placeholder: "Rechercher par titre, extrait ou auteur…" },
    ],
  },
  "/articlefeedback/unique": {
    resourceKey: "article-feedback",
    fields: [
      { name: "article_key", label: "Article" },
      { name: "vote", label: "Vote", type: "select", options: ARTICLE_FEEDBACK_VOTE_OPTIONS },
      { name: "query", label: "Recherche", placeholder: "Rechercher par article ou commentaire…" },
    ],
  },
  "/articlefeedback/group": {
    resourceKey: "article-feedback-groups",
    queryKey: ["article-feedback-groups", "admin-list"],
    fields: [{ name: "query", label: "Recherche", placeholder: "Rechercher par clé d'article…" }],
  },
  "/categories": {
    resourceKey: "categories",
    fields: [
      {
        name: "context",
        label: "Contexte",
        type: "select",
        allLabel: "Tous les contextes",
        options: CATEGORY_CONTEXT_OPTIONS,
      },
      { name: "sortBy", label: "Trier par", type: "select", options: CONTENT_SORT_OPTIONS },
      { name: "sortDir", label: "Ordre", type: "select", options: SORT_DIRECTION_OPTIONS },
      { name: "query", label: "Recherche", placeholder: "Rechercher par nom de catégorie…" },
    ],
  },
  "/faqs": {
    resourceKey: "faqs",
    fields: [
      { name: "category", label: "Catégorie", type: "select" },
      { name: "sortBy", label: "Trier par", type: "select", options: FAQ_SORT_OPTIONS },
      { name: "sortDir", label: "Ordre", type: "select", options: SORT_DIRECTION_OPTIONS },
      { name: "query", label: "Recherche", placeholder: "Rechercher dans les questions et réponses…" },
    ],
  },
  "/newsletter/subscribers": {
    resourceKey: "newsletter-subscribers",
    fields: [
      { name: "source", label: "Source", type: "select", options: NEWSLETTER_SOURCE_OPTIONS },
      { name: "status", label: "Statut", type: "select", options: NEWSLETTER_STATUS_OPTIONS },
      { name: "category", label: "Catégorie", type: "select" },
      { name: "query", label: "Recherche", placeholder: "Rechercher par nom ou e-mail…" },
    ],
  },
  "/newsletter/campaigns": {
    resourceKey: "newsletter-campaigns",
    defaultPerPage: 10,
    fields: [],
  },
  "/ressources": {
    resourceKey: "resources",
    fields: [
      { name: "category", label: "Catégorie", type: "select", options: RESOURCE_CATEGORY_OPTIONS },
      { name: "isActive", label: "Actif", type: "boolean" },
      { name: "sortBy", label: "Trier par", type: "select", options: CONTENT_SORT_OPTIONS },
      { name: "sortDir", label: "Ordre", type: "select", options: SORT_DIRECTION_OPTIONS },
      { name: "query", label: "Recherche", placeholder: "Rechercher par titre, description ou statut…" },
    ],
  },
  "/services": {
    resourceKey: "services",
    fields: [
      { name: "category", label: "Catégorie", type: "select", options: SERVICE_CATEGORY_OPTIONS },
      {
        name: "sortBy",
        label: "Trier par",
        type: "select",
        options: [
          { value: "default", label: "Par défaut" },
          { value: "alpha", label: "Alphabétique" },
          { value: "featured", label: "Mis en avant" },
        ],
      },
      { name: "sortDir", label: "Ordre", type: "select", options: SORT_DIRECTION_OPTIONS },
      { name: "query", label: "Recherche", placeholder: "Rechercher par titre ou description…" },
    ],
  },
  "/shortlinks": {
    resourceKey: "shortlinks",
    fields: [
      { name: "category", label: "Catégorie", type: "select", options: SHORTLINK_CATEGORY_OPTIONS },
      {
        name: "sortBy",
        label: "Trier par",
        type: "select",
        options: [
          { value: "default", label: "Par défaut" },
          { value: "clicks", label: "Nombre de clics" },
          { value: "alpha", label: "Alphabétique" },
        ],
      },
      { name: "sortDir", label: "Ordre", type: "select", options: SORT_DIRECTION_OPTIONS },
      { name: "query", label: "Recherche", placeholder: "Rechercher par alias ou URL…" },
    ],
  },
  "/trainings/catalogs": {
    resourceKey: "trainings",
    fields: [
      {
        name: "category",
        label: "Thème",
        type: "select",
      },
      { name: "level", label: "Niveau", type: "select", options: TRAINING_LEVEL_OPTIONS },
      { name: "has_seat_limit", label: "Places limitées", type: "boolean" },
      { name: "availableOnly", label: "Places disponibles", type: "boolean" },
      { name: "query", label: "Recherche", placeholder: "Rechercher par titre ou description…" },
    ],
  },
  "/testimonials": {
    resourceKey: "testimonials",
    fields: [
      { name: "rating", label: "Note", type: "select", options: TESTIMONIAL_RATING_OPTIONS },
      { name: "featured", label: "Mis en avant", type: "boolean" },
      { name: "sortBy", label: "Trier par", type: "select", options: TESTIMONIAL_SORT_OPTIONS },
      { name: "sortDir", label: "Ordre", type: "select", options: SORT_DIRECTION_OPTIONS },
      { name: "query", label: "Recherche", placeholder: "Rechercher par nom ou témoignage…" },
    ],
  },
};
