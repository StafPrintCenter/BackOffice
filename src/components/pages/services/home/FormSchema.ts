import { z } from "zod";

export const serviceFormSchema = z.object({
  title: z.string().trim().min(2, "Le titre doit faire au moins 2 caractères").max(100),
  slug: z.string().trim().max(100).optional(),
  category: z.enum(["digital", "impression", "formation"], {
    required_error: "Veuillez choisir un type de prestation",
  }),
  icon: z.string().trim().min(1, "L'icône est requise").max(50),
  color: z.string().trim().min(1, "La couleur est requise").max(20),
  featured: z.boolean(),
  short: z.string().trim().min(2, "La description courte est requise").max(300),
  long: z
    .string()
    .trim()
    .min(10, "La description longue doit faire au moins 10 caractères")
    .max(2000),
});

export type ServiceFormValues = z.infer<typeof serviceFormSchema>;

export const emptyServiceForm: ServiceFormValues = {
  title: "",
  slug: "",
  category: "digital",
  icon: "Sparkles",
  color: "#E07856",
  featured: false,
  short: "",
  long: "",
};
