import type { AdminListFilterConfig } from "./types";
import {
  APPOINTMENT_MODE_OPTIONS,
  APPOINTMENT_STATUS_OPTIONS,
  CONTACT_STATUS_OPTIONS,
  CONTENT_SORT_OPTIONS,
  ADMIN_LEVEL_OPTIONS,
  ECOSYSTEM_CATEGORY_OPTIONS,
  ECOSYSTEM_STATUS_OPTIONS,
  ETHICAL_CATEGORY_OPTIONS,
  INTERNSHIP_STATUS_OPTIONS,
  JOB_APPLICATION_EDUCATION_LEVEL_OPTIONS,
  JOB_APPLICATION_STATUS_OPTIONS,
  JOB_OFFER_CONTRACT_OPTIONS,
  JOB_OFFER_STATUS_OPTIONS,
  JOB_OFFER_WORK_MODE_OPTIONS,
  MEMBER_SORT_OPTIONS,
  REPORT_STATUS_OPTIONS,
  REPORTABLE_TYPE_OPTIONS,
  REVIEW_FORM_STATUS_OPTIONS,
  REVIEW_INVITATION_STATUS_OPTIONS,
  REVIEW_PUBLICATION_STATUS_OPTIONS,
  SORT_DIRECTION_OPTIONS,
  STAT_SORT_OPTIONS,
  STUDENT_SORT_OPTIONS,
  USER_ROLE_OPTIONS,
  WAITLIST_PLATFORM_OPTIONS,
} from "./options";

export const operationsListFilterConfigs: Record<string, AdminListFilterConfig> = {
  "/appointments/liste": {
    resourceKey: "appointments",
    fields: [
      { name: "status", label: "Statut", type: "select", options: APPOINTMENT_STATUS_OPTIONS },
      { name: "mode", label: "Mode", type: "select", options: APPOINTMENT_MODE_OPTIONS },
      { name: "query", label: "Recherche", placeholder: "Rechercher par nom, e-mail ou sujet…" },
    ],
  },
  "/ecosystem": {
    resourceKey: "ecosystem-sites",
    fields: [
      { name: "category", label: "Catégorie", type: "select", options: ECOSYSTEM_CATEGORY_OPTIONS },
      { name: "status", label: "Statut", type: "select", options: ECOSYSTEM_STATUS_OPTIONS },
      { name: "sortBy", label: "Trier par", type: "select", options: CONTENT_SORT_OPTIONS },
      { name: "sortDir", label: "Ordre", type: "select", options: SORT_DIRECTION_OPTIONS },
      { name: "query", label: "Recherche", placeholder: "Rechercher par nom ou description…" },
    ],
  },
  "/internships": {
    resourceKey: "internship-requests",
    fields: [
      { name: "status", label: "Statut", type: "select", options: INTERNSHIP_STATUS_OPTIONS },
      { name: "institution", label: "Établissement" },
      { name: "field_of_study", label: "Domaine d'étude" },
      { name: "sortBy", label: "Trier par", type: "select", options: CONTENT_SORT_OPTIONS },
      { name: "sortDir", label: "Ordre", type: "select", options: SORT_DIRECTION_OPTIONS },
      { name: "query", label: "Recherche", placeholder: "Rechercher par nom, e-mail, établissement ou domaine…" },
    ],
  },
  "/jobs/applications": {
    resourceKey: "job-applications",
    fields: [
      { name: "job_offer_id", label: "Offre d'emploi", type: "select" },
      {
        name: "education_level",
        label: "Niveau d'étude",
        type: "select",
        options: JOB_APPLICATION_EDUCATION_LEVEL_OPTIONS,
      },
      {
        name: "status",
        label: "Statut",
        type: "select",
        options: JOB_APPLICATION_STATUS_OPTIONS,
      },
      { name: "query", label: "Recherche", placeholder: "Rechercher par nom, e-mail ou poste…" },
    ],
  },
  "/jobs/offers": {
    resourceKey: "job-offers",
    fields: [
      { name: "status", label: "Statut", type: "select", options: JOB_OFFER_STATUS_OPTIONS },
      {
        name: "work_mode",
        label: "Mode de travail",
        type: "select",
        options: JOB_OFFER_WORK_MODE_OPTIONS,
      },
      {
        name: "contract_type",
        label: "Contrat",
        type: "select",
        options: JOB_OFFER_CONTRACT_OPTIONS,
      },
      {
        name: "sortBy",
        label: "Trier par",
        type: "select",
        options: [
          { value: "default", label: "Par défaut" },
          { value: "num_positions", label: "Nombre de postes" },
          { value: "applications_count", label: "Nombre de candidatures" },
        ],
      },
      { name: "sortDir", label: "Ordre", type: "select", options: SORT_DIRECTION_OPTIONS },
      { name: "query", label: "Recherche", placeholder: "Rechercher par titre d'offre…" },
    ],
  },
  "/members/admins": {
    resourceKey: "admins",
    fields: [
      { name: "level", label: "Rôle", type: "select", options: ADMIN_LEVEL_OPTIONS },
      { name: "blocked", label: "Compte bloqué", type: "boolean" },
      { name: "sortBy", label: "Trier par", type: "select", options: MEMBER_SORT_OPTIONS },
      { name: "sortDir", label: "Ordre", type: "select", options: SORT_DIRECTION_OPTIONS },
      { name: "query", label: "Recherche", placeholder: "Rechercher par nom ou e-mail…" },
    ],
  },
  "/members/instructors": {
    resourceKey: "instructors",
    fields: [
      { name: "blocked", label: "Compte bloqué", type: "boolean" },
      { name: "category_id", label: "ID catégorie" },
      { name: "training_id", label: "ID formation" },
      { name: "sortBy", label: "Trier par", type: "select", options: MEMBER_SORT_OPTIONS },
      { name: "sortDir", label: "Ordre", type: "select", options: SORT_DIRECTION_OPTIONS },
      { name: "query", label: "Recherche", placeholder: "Rechercher par nom ou e-mail…" },
    ],
  },
  "/members/students": {
    resourceKey: "students",
    fields: [
      { name: "blocked", label: "Compte bloqué", type: "boolean" },
      { name: "birth_date_from", label: "Né après le", type: "date" },
      { name: "birth_date_to", label: "Né avant le", type: "date" },
      { name: "sortBy", label: "Trier par", type: "select", options: STUDENT_SORT_OPTIONS },
      { name: "sortDir", label: "Ordre", type: "select", options: SORT_DIRECTION_OPTIONS },
      { name: "query", label: "Recherche", placeholder: "Rechercher par nom, e-mail ou profession…" },
    ],
  },
  "/members/users": {
    resourceKey: "users",
    fields: [
      { name: "role", label: "Rôle", type: "select", options: USER_ROLE_OPTIONS },
      { name: "blocked", label: "Compte bloqué", type: "boolean" },
      { name: "sortBy", label: "Trier par", type: "select", options: MEMBER_SORT_OPTIONS },
      { name: "sortDir", label: "Ordre", type: "select", options: SORT_DIRECTION_OPTIONS },
      { name: "query", label: "Recherche", placeholder: "Rechercher par nom ou e-mail…" },
    ],
  },
  "/messages": {
    resourceKey: "contacts",
    fields: [
      { name: "status", label: "Statut", type: "select", options: CONTACT_STATUS_OPTIONS },
      { name: "query", label: "Recherche", placeholder: "Rechercher par nom, e-mail ou message…" },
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
      { name: "query", label: "Recherche", placeholder: "Rechercher par nom de projet ou client…" },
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
      { name: "query", label: "Recherche", placeholder: "Rechercher dans le message du signalement…" },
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
      { name: "query", label: "Recherche", placeholder: "Rechercher par code de suivi, faits ou personnes…" },
    ],
  },
  "/reviews/forms": {
    resourceKey: "review-forms",
    fields: [
      { name: "category_id", label: "Catégorie", type: "select" },
      { name: "status", label: "Statut", type: "select", options: REVIEW_FORM_STATUS_OPTIONS },
      { name: "query", label: "Recherche", placeholder: "Rechercher par titre de formulaire…" },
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
      { name: "query", label: "Recherche", placeholder: "Rechercher par titre, contenu ou auteur…" },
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
    fields: [
      { name: "sortBy", label: "Trier par", type: "select", options: STAT_SORT_OPTIONS },
      { name: "sortDir", label: "Ordre", type: "select", options: SORT_DIRECTION_OPTIONS },
      { name: "query", label: "Recherche", placeholder: "Rechercher par clé ou libellé…" },
    ],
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
      { name: "query", label: "Recherche", placeholder: "Rechercher par e-mail ou plateforme…" },
    ],
  },
};
