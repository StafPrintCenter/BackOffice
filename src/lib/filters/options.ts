import { SERVICE_CATEGORIES } from "@/data/services";
import { RESOURCE_CATEGORIES } from "@/data/resources";
import { PAYMENT_METHOD_LABELS } from "@/data/trainingPayments";
import {
  POST_STATUS_LABELS,
  POST_SORT_LABELS,
  POST_TYPE_LABELS,
  REPORT_REASON_LABELS,
  REPORT_REASONS,
} from "@/data/community";
import {
  REPORT_LEVEL_LABELS,
  REPORT_STATUS_LABELS as COMMUNITY_REPORT_STATUS_LABELS,
  TARGET_TYPE_LABELS,
} from "@/data/communityAdmin";
import { JOB_EDUCATION_LEVEL_LABELS } from "@/data/jobOffers";

const choices = (labels: Record<string, string>) =>
  Object.entries(labels).map(([value, label]) => ({ value, label }));

export const CATEGORY_CONTEXT_OPTIONS = choices({
  formation: "Formation",
  project: "Projet",
  article: "Article",
  newsletter: "Newsletter",
});

export const ANNOUNCEMENT_TYPE_OPTIONS = choices({
  banner: "Bannière",
  popup: "Popup",
  toast: "Notification",
  modal: "Fenêtre modale",
});

export const ARTICLE_SORT_OPTIONS = choices({
  default: "Par défaut",
  alpha: "Alphabétique",
  author: "Auteur",
  date: "Date",
});

export const APPOINTMENT_STATUS_OPTIONS = choices({
  pending: "En attente",
  confirmed: "Confirmé",
  cancelled: "Annulé",
  completed: "Terminé",
});

export const APPOINTMENT_MODE_OPTIONS = choices({
  presentiel: "Présentiel",
  en_ligne: "En ligne",
});

export const REPORT_STATUS_OPTIONS = choices({
  pending: "En attente",
  in_review: "En cours",
  resolved: "Résolu",
  dismissed: "Rejeté",
});

export const ECOSYSTEM_CATEGORY_OPTIONS = choices({
  principal: "Principal",
  outil: "Outil",
  formation: "Formation",
  communication: "Communication",
  divertissement: "Divertissement",
});

export const ECOSYSTEM_STATUS_OPTIONS = choices({
  available: "Disponible",
  building: "En construction",
});

export const INTERNSHIP_STATUS_OPTIONS = choices({
  pending: "En attente",
  under_review: "En cours d'examen",
  additional_info_requested: "Informations demandées",
  accepted: "Acceptée",
  rejected: "Rejetée",
});

export const JOB_APPLICATION_STATUS_OPTIONS = choices({
  pending: "En attente",
  reviewing: "En cours d'examen",
  shortlisted: "Présélectionné",
  accepted: "Accepté",
  rejected: "Rejeté",
});

export const JOB_OFFER_STATUS_OPTIONS = choices({
  draft: "Brouillon",
  published: "Publiée",
  disabled: "Désactivée",
});

export const ARTICLE_FEEDBACK_VOTE_OPTIONS = choices({
  up: "Utile",
  down: "Pas utile",
});

export const JOB_OFFER_WORK_MODE_OPTIONS = choices({
  presentiel: "Présentiel",
  hybride: "Hybride",
  teletravail: "Télétravail",
});

export const JOB_OFFER_CONTRACT_OPTIONS = choices({
  cdi: "CDI",
  cdd: "CDD",
  stage: "Stage",
  freelance: "Freelance",
  alternance: "Alternance",
});

export const JOB_APPLICATION_EDUCATION_LEVEL_OPTIONS = Object.entries(
  JOB_EDUCATION_LEVEL_LABELS,
).map(([value, label]) => ({ value, label }));

export const ADMIN_LEVEL_OPTIONS = choices({
  default: "Standard",
  super_admin: "Super administrateur",
  editor: "Éditeur",
});

export const USER_ROLE_OPTIONS = choices({
  user: "Utilisateur",
  admin: "Administrateur",
  super_admin: "Super administrateur",
});

export const MEMBER_SORT_OPTIONS = choices({
  alpha: "Alphabétique",
  last_activity: "Dernière activité",
  registration: "Date d'inscription",
});

export const STUDENT_SORT_OPTIONS = choices({
  alpha: "Alphabétique",
  last_activity: "Dernière activité",
  registration: "Date d'inscription",
  birth_date: "Date de naissance",
});

export const CONTENT_SORT_OPTIONS = choices({
  alpha: "Alphabétique",
  date: "Date",
});

export const FAQ_SORT_OPTIONS = choices({
  order: "Ordre d'affichage",
  alpha: "Alphabétique",
  date: "Date",
});

export const STAT_SORT_OPTIONS = choices({
  alpha: "Alphabétique",
  value: "Valeur",
});

export const TESTIMONIAL_SORT_OPTIONS = choices({
  alpha: "Alphabétique",
  rating: "Note",
  featured: "Mise en avant",
});

export const TESTIMONIAL_RATING_OPTIONS = choices({
  "1": "1 étoile",
  "2": "2 étoiles",
  "3": "3 étoiles",
  "4": "4 étoiles",
  "5": "5 étoiles",
});

export const CONTACT_STATUS_OPTIONS = choices({
  new: "Nouveau",
  in_progress: "En cours",
  resolved: "Résolu",
  closed: "Fermé",
});

export const NEWSLETTER_STATUS_OPTIONS = choices({
  active: "Actif",
  unsubscribed: "Désabonné",
  blocked: "Bloqué",
});

export const NEWSLETTER_SOURCE_OPTIONS = choices({
  direct: "Inscription directe",
  admin_conversion: "Conversion administration",
  instructor_conversion: "Conversion formateur",
  student_conversion: "Conversion apprenant",
});

export const NOTIFICATION_CATEGORY_OPTIONS = choices({
  security: "Sécurité",
  general: "Général",
  profile: "Profil",
  training: "Formations",
  payment: "Paiements",
  community: "Communauté",
});

export const SORT_DIRECTION_OPTIONS = choices({
  asc: "Croissant",
  desc: "Décroissant",
});

export const PROJECT_SORT_OPTIONS = choices({
  default: "Par défaut",
  alpha: "Alphabétique",
  client: "Client",
});

export const REPORTABLE_TYPE_OPTIONS = choices({
  short_link: "Lien court",
  service: "Service",
  training: "Formation",
  article: "Article",
  project: "Projet",
});

export const RESOURCE_CATEGORY_OPTIONS = RESOURCE_CATEGORIES.map((value) => ({
  value,
  label: value,
}));

export const SERVICE_CATEGORY_OPTIONS = SERVICE_CATEGORIES.map(({ value, label }) => ({
  value,
  label,
}));

export const REVIEW_FORM_STATUS_OPTIONS = choices({
  draft: "Brouillon",
  published: "Publiée",
  disabled: "Désactivée",
});

export const REVIEW_INVITATION_STATUS_OPTIONS = choices({
  pending: "En attente",
  opened: "Ouverte",
  completed: "Terminée",
  expired: "Expirée",
  revoked: "Révoquée",
});

export const REVIEW_PUBLICATION_STATUS_OPTIONS = choices({
  pending: "En attente",
  approved: "Approuvée",
  rejected: "Rejetée",
  hidden: "Masquée",
  featured: "Mise en avant",
});

export const ETHICAL_CATEGORY_OPTIONS = choices({
  "Corruption active ou passive": "Corruption active ou passive",
  "Fraude ou surfacturation": "Fraude ou surfacturation",
  "Conflit d'intérêts": "Conflit d'intérêts",
  "Détournement de biens": "Détournement de biens",
  "Harcèlement ou abus d'autorité": "Harcèlement ou abus d'autorité",
  "Autre manquement éthique": "Autre manquement éthique",
});

export const SHORTLINK_CATEGORY_OPTIONS = choices({
  design: "Design",
  web: "Web",
  print: "Impression",
  video: "Vidéo",
  formation: "Formation",
  tips: "Conseils",
  news: "Actualités",
  blog: "Blog",
  newsletter: "Newsletter",
  other: "Autre",
  documentation: "Documentation",
  chat: "Chat",
});

export const WAITLIST_PLATFORM_OPTIONS = choices({
  instructor: "Espace Formateur",
  student: "Espace Apprenant",
  meet: "SPC Meet",
  roadmap: "SPC Roadmap",
  other: "Autre",
});

export const TRAINING_LEVEL_OPTIONS = choices({
  Débutant: "Débutant",
  Intermédiaire: "Intermédiaire",
  Avancé: "Avancé",
});

export const TRAINING_REGISTRATION_STATUS_OPTIONS = choices({
  pending: "En attente",
  contacted: "Contacté",
  accepted: "Accepté",
  rejected: "Rejeté",
  cancelled: "Annulé",
});

export const TRAINING_SESSION_STATUS_OPTIONS = choices({
  published: "Publiée",
  suspended: "Suspendue",
});

export const TRAINING_SESSION_MODALITY_OPTIONS = choices({
  in_person: "Présentiel",
  online: "En ligne",
});

export const COMMUNITY_REPORT_STATUS_OPTIONS = choices({
  ...COMMUNITY_REPORT_STATUS_LABELS,
});

export const COMMUNITY_REPORT_LEVEL_OPTIONS = choices(REPORT_LEVEL_LABELS);

export const COMMUNITY_REPORT_REASON_OPTIONS = REPORT_REASONS.map((value) => ({
  value,
  label: REPORT_REASON_LABELS[value],
}));

export const COMMUNITY_REPORT_TARGET_OPTIONS = choices(TARGET_TYPE_LABELS);

export const POST_TYPE_OPTIONS = choices(POST_TYPE_LABELS);

export const POST_STATUS_OPTIONS = choices(POST_STATUS_LABELS);

export const POST_SORT_OPTIONS = choices(POST_SORT_LABELS);

export const PAYMENT_METHOD_OPTIONS = Object.entries(PAYMENT_METHOD_LABELS).map(
  ([value, label]) => ({ value, label }),
);

export const TRAINING_REVIEW_SORT_OPTIONS = choices({
  created_at: "Date de création",
  title: "Titre",
  updated_at: "Dernière modification",
});
