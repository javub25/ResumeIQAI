import { ExperienceLevel } from "@/app/features/Experience/domain/models/Experience.models";
import { ExperienceOption } from "@/app/features/Experience/presentation/models/Experience.userInterface.models";

export const EXPERIENCE_LEVEL_DESCRIPTIONS: Record<ExperienceLevel, string> =
{
  junior: "0–2 years experience, entry-level roles, internships",
  mid: "3–6 years experience, mid-level or specialist roles",
  senior: "7+ years experience, leadership, architecture, strategy",
};

export const EXPERIENCES_LEVEL_YEARS: ExperienceOption[] =
[
  { id: "junior", role: "Junior", years: "0–2 yrs", icon: "/icons/junior.svg" },
  { id: "mid", role: "Mid-Senior", years: "3–6 yrs", icon: "/icons/mid.svg" },
  { id: "senior", role: "Senior", years: "7+ yrs", icon: "/icons/senior.svg" },
];