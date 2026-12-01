import { z } from "zod";

export const jobOfferSchema = z
  .object({
    title: z.string().trim().min(2).max(255),
    summary: z.string().trim().min(2).max(500),
    department: z.string().trim().max(150).optional(),
    contractType: z.enum(["cdi", "cdd", "stage", "freelance", "alternance"]),
    workMode: z.enum(["presentiel", "hybride", "teletravail"]),
    location: z.string().trim().max(150).optional(),
    numPositions: z.string().optional(),
    description: z.string().trim().min(2),
    missions: z.array(z.string().trim()),
    profile: z.array(z.string().trim()),
    educationLevel: z
      .enum(["sans_diplome", "bepc", "bac", "bac+2", "bac+3", "master", "doctorat"])
      .optional(),
    salaryMin: z.string().optional(),
    salaryMax: z.string().optional(),
    publishedAt: z.string().optional(),
    expiresAt: z.string().min(1, "La date d'expiration est requise"),
  })
  .superRefine((value, context) => {
    if (value.workMode !== "teletravail" && !value.location?.trim()) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["location"],
        message: "Le lieu est requis sauf en télétravail",
      });
    }
  });

export type JobOfferFormValues = z.infer<typeof jobOfferSchema>;

export const emptyJobOfferForm: JobOfferFormValues = {
  title: "",
  summary: "",
  department: "",
  contractType: "cdi",
  workMode: "presentiel",
  location: "",
  numPositions: "",
  description: "",
  missions: [""],
  profile: [""],
  educationLevel: undefined,
  salaryMin: "",
  salaryMax: "",
  publishedAt: "",
  expiresAt: "",
};
