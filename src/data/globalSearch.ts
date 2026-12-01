export type AdminGlobalSearchType =
  | "article"
  | "category"
  | "service"
  | "project"
  | "resource"
  | "faq"
  | "testimonial"
  | "announcement"
  | "ecosystem_site"
  | "short_link"
  | "stat"
  | "user"
  | "admin"
  | "student"
  | "instructor"
  | "contact"
  | "appointment"
  | "newsletter_subscriber"
  | "newsletter_campaign"
  | "internship"
  | "job_offer"
  | "job_application"
  | "community_post"
  | "community_report"
  | "article_feedback"
  | "review_form"
  | "review_invitation"
  | "review_response"
  | "ethical_report"
  | "site_report"
  | "waitlist"
  | "training"
  | "training_session"
  | "training_registration"
  | "training_payment";

export interface APIAdminGlobalSearchResult {
  type: AdminGlobalSearchType;
  label: string;
  id: string;
  title: string;
  description: string;
  href: string;
}
