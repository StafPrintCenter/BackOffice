import { z } from "zod";

export const statFormSchema = z.object({
  key: z.enum(["projects", "clients", "experience", "trainings"], {
    message: "Choisissez une clé valide",
  }),
  value: z.number().min(0),
  suffix: z.string().max(10),
  label: z.string().trim().min(2).max(80),
});

export type StatFormValues = z.infer<typeof statFormSchema>;

export const emptyStatForm: StatFormValues = {
  key: "projects",
  value: 0,
  suffix: "",
  label: "",
};
