import { z } from "zod";

export const shortLinkSchema = z.object({
  long_url: z.string().trim().url(),
  alias: z.string().trim().min(2).max(30).optional().or(z.literal("")),
  category: z.string().trim().min(1, "Choisissez une catégorie"),
  is_active: z.boolean(),
  activate_at: z.string().trim().optional().or(z.literal("")),
  expires_at: z.string().trim().optional().or(z.literal("")),
});

export type ShortLinkFormValues = z.infer<typeof shortLinkSchema>;

export const emptyShortLinkForm: ShortLinkFormValues = {
  long_url: "",
  alias: "",
  category: "other",
  is_active: true,
  activate_at: "",
  expires_at: "",
};
