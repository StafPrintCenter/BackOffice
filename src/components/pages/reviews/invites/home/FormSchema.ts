import { z } from "zod";

export const reviewInvitationSchema = z
  .object({
    review_form_id: z.string().min(1, "Le formulaire est requis"),
    project_mode: z.enum(["existing", "custom", "none"]),
    project_id: z.string().optional(),
    project_name: z.string().optional(),
    client_name: z.string().trim().min(2, "Le nom du client est requis"),
    client_email: z.string().trim().email("E-mail invalide"),
    max_responses: z.number().int().min(1).optional(),
    expires_at: z.string().optional(),
  })
  .refine((value) => value.project_mode !== "existing" || !!value.project_id, {
    message: "Sélectionnez un projet",
    path: ["project_id"],
  })
  .refine((value) => value.project_mode !== "custom" || !!value.project_name?.trim(), {
    message: "Le nom du projet est requis",
    path: ["project_name"],
  });

export type ReviewInvitationFormValues = z.infer<typeof reviewInvitationSchema>;

export const emptyReviewInvitationForm: ReviewInvitationFormValues = {
  review_form_id: "",
  project_mode: "none",
  project_id: "",
  project_name: "",
  client_name: "",
  client_email: "",
  max_responses: undefined,
  expires_at: "",
};
