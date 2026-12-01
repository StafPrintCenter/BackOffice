import type { APIAdminJobOffer, JobEducationLevel, JobOfferWorkMode } from "@/data/jobOffers";

export interface JobOfferEditForm {
  title: string;
  summary: string;
  department: string;
  workMode: JobOfferWorkMode;
  location: string;
  numPositions: string;
  description: string;
  missions: string[];
  educationLevel: JobEducationLevel | "";
  expiresAt: string;
}

export function toJobOfferEditForm(offer: APIAdminJobOffer): JobOfferEditForm {
  return {
    title: offer.title ?? "",
    summary: offer.summary ?? "",
    department: offer.department ?? "",
    workMode: offer.workMode,
    location: offer.location ?? "",
    numPositions: offer.numPositions != null ? String(offer.numPositions) : "",
    description: offer.description ?? "",
    missions: offer.missions.length > 0 ? offer.missions : [""],
    educationLevel: offer.educationLevel ?? "",
    expiresAt: offer.expiresAt ? offer.expiresAt.slice(0, 16) : "",
  };
}
