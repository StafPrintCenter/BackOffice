import type { AdminListFilterConfig } from "../admin/list-filter-types";
import {
  APPOINTMENT_MODE_OPTIONS,
  APPOINTMENT_STATUS_OPTIONS,
  CONTACT_STATUS_OPTIONS,
  ECOSYSTEM_CATEGORY_OPTIONS,
  ECOSYSTEM_STATUS_OPTIONS,
  ETHICAL_CATEGORY_OPTIONS,
  INTERNSHIP_STATUS_OPTIONS,
  JOB_APPLICATION_STATUS_OPTIONS,
  JOB_OFFER_STATUS_OPTIONS,
  REPORT_STATUS_OPTIONS,
  REPORTABLE_TYPE_OPTIONS,
  REVIEW_FORM_STATUS_OPTIONS,
  REVIEW_INVITATION_STATUS_OPTIONS,
  REVIEW_PUBLICATION_STATUS_OPTIONS,
  WAITLIST_PLATFORM_OPTIONS,
} from "../admin/list-filter-options";

export const operationsListFilterConfigs: Record<string, AdminListFilterConfig> = {
  "/appointments/liste": {
    resourceKey: "appointments",
    fields: [
      { name: "status", label: "Statut", type: "select", options: APPOINTMENT_STATUS_OPTIONS },
      { name: "mode", label: "Mode", type: "select", options: APPOINTMENT_MODE_OPTIONS },
      { name: "query", label: "Recherche", placeholder: "Nom, email ou sujet…" },
    ],
  },
  "/ecosystem": {
    resourceKey: "ecosystem-sites",
    fields: [
      { name: "category", label: "Catégorie", type: "select", options: ECOSYSTEM_CATEGORY_OPTIONS },
      { name: "status", label: "Statut", type: "select", options: ECOSYSTEM_STATUS_OPTIONS },
      { name: "query", label: "Recherche" },
    ],
  },
  "/internships": {
    resourceKey: "internship-requests",
    fields: [
      { name: "status", label: "Statut", type: "select", options: INTERNSHIP_STATUS_OPTIONS },
      { name: "query", label: "Recherche" },
    ],
  },
  "/jobs/applications": {
    resourceKey: "job-applications",
    fields: [
      { name: "job_offer_id", label: "Offre d'emploi" },
      {
        name: "status",
        label: "Statut",
        type: "select",
        options: JOB_APPLICATION_STATUS_OPTIONS,
      },
      { name: "query", label: "Recherche", placeholder: "Nom, email ou poste…" },
    ],
  },
  "/jobs/offers": {
    resourceKey: "job-offers",
    fields: [
      { name: "status", label: "Statut", type: "select", options: JOB_OFFER_STATUS_OPTIONS },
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
      { name: "status", label: "Statut", type: "select", options: CONTACT_STATUS_OPTIONS },
      { name: "query", label: "Recherche", placeholder: "Nom, email ou message…" },
    ],
  },
  "/projects": {
    resourceKey: "projects",
    fields: [
      { name: "category", label: "Catégorie", type: "select" },
      {
        name: "sortBy",
        label: "Trier par",
        type: "select",
        options: [
          { value: "default", label: "Par défaut" },
          { value: "alpha", label: "Alphabétique" },
          { value: "client", label: "Client" },
        ],
      },
      {
        name: "sortDir",
        label: "Ordre",
        type: "select",
        options: [
          { value: "asc", label: "Croissant" },
          { value: "desc", label: "Décroissant" },
        ],
      },
      { name: "query", label: "Recherche" },
    ],
  },
  "/reports/site": {
    resourceKey: "reports",
    fields: [
      { name: "status", label: "Statut", type: "select", options: REPORT_STATUS_OPTIONS },
      {
        name: "reportable_type",
        label: "Type de contenu",
        type: "select",
        options: REPORTABLE_TYPE_OPTIONS,
      },
      { name: "query", label: "Recherche", placeholder: "Message du signalement…" },
    ],
  },
  "/reports/ethical": {
    resourceKey: "ethical-reports",
    defaultPerPage: 10,
    fields: [
      { name: "status", label: "Statut", type: "select", options: REPORT_STATUS_OPTIONS },
      {
        name: "category",
        label: "Catégorie",
        type: "select",
        options: ETHICAL_CATEGORY_OPTIONS,
      },
      { name: "query", label: "Recherche", placeholder: "Code de suivi, faits ou personnes…" },
    ],
  },
  "/reviews/forms": {
    resourceKey: "review-forms",
    fields: [
      { name: "status", label: "Statut", type: "select", options: REVIEW_FORM_STATUS_OPTIONS },
      { name: "query", label: "Recherche", placeholder: "Titre du formulaire…" },
    ],
  },
  "/reviews/invites": {
    resourceKey: "review-invitations",
    fields: [
      { name: "project_id", label: "ID projet" },
      { name: "review_form_id", label: "ID formulaire" },
      {
        name: "status",
        label: "Statut",
        type: "select",
        options: REVIEW_INVITATION_STATUS_OPTIONS,
      },
      { name: "query", label: "Recherche" },
    ],
  },
  "/reviews/responses": {
    resourceKey: "review-responses",
    fields: [
      { name: "review_form_id", label: "ID formulaire" },
      { name: "project_id", label: "ID projet" },
      {
        name: "publication_status",
        label: "Statut de publication",
        type: "select",
        options: REVIEW_PUBLICATION_STATUS_OPTIONS,
      },
      { name: "allow_publication", label: "Publication autorisée", type: "boolean" },
    ],
  },
  "/stats": {
    resourceKey: "stats",
    supportsPagination: false,
    fields: [],
  },
  "/waitlist": {
    resourceKey: "waitlist",
    defaultPerPage: 10,
    fields: [
      {
        name: "platform_name",
        label: "Plateforme",
        type: "select",
        options: WAITLIST_PLATFORM_OPTIONS,
      },
      { name: "query", label: "Recherche", placeholder: "Email ou plateforme…" },
    ],
  },
};
