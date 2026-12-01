import { z } from "zod";

export const reviewFormSchema = z.object({
  title: z.string().trim().min(2).max(150),
  description: z.string().trim().min(2).max(1000),
  category_id: z.string().trim().optional(),
  expires_at: z.string().trim().optional(),
  max_responses: z.number().int().min(0).optional(),
  allow_response_edit: z.boolean(),
});

export type ReviewFormValues = z.infer<typeof reviewFormSchema>;

export const emptyReviewForm: ReviewFormValues = {
  title: "",
  description: "",
  category_id: "",
  expires_at: "",
  max_responses: undefined,
  allow_response_edit: true,
};
