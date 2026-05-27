import { VALID_EXPERIENCES } from "@/app/features/Experience/domain/data/Experience.data";
import { ExperienceLevel } from "@/app/features/Experience/domain/models/Experience.models";

export const isValidExperience = (value: ExperienceLevel) =>
{
  return VALID_EXPERIENCES.includes(value);
};