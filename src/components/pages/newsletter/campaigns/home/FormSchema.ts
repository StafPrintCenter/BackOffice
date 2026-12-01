import { z } from "zod";
import { NEWSLETTER_SUBSCRIBER_SOURCES } from "@/data/newsletterSubscriber";

export const newsletterCampaignSchema = z.object({
  subject: z.string().trim().min(2, "Le sujet doit contenir au moins 2 caractères").max(150),
  body: z.string().trim().min(10, "Le contenu doit contenir au moins 10 caractères"),
  category_id: z.string().trim().optional(),
  sources: z.array(z.enum(NEWSLETTER_SUBSCRIBER_SOURCES)).optional(),
});

export type NewsletterCampaignFormValues = z.infer<typeof newsletterCampaignSchema>;

export const emptyNewsletterCampaignForm: NewsletterCampaignFormValues = {
  subject: "",
  body: "",
  category_id: "",
  sources: [],
};
