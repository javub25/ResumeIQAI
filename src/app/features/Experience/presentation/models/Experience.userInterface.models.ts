import { WithResetAnalysis } from "@/app/features/Analysis/domain/models/Analysis.models";
import { ExperienceLevel } from "@/app/features/Experience/domain/models/Experience.models";

interface ExperienceOption {
  id: ExperienceLevel;
  role: string;
  years: string;
  icon: string;
}

interface ExperienceItemsProps extends WithResetAnalysis {
  profile: ExperienceOption;
}

type WithSetExperience = {
  setExperience: (experience: ExperienceLevel) => void;
};

type ExperienceActionsType = WithSetExperience & WithResetAnalysis;

type ExperienceSelectedType = Pick<ExperienceOption, "id"> & ExperienceActionsType;

export type {
  ExperienceOption,
  ExperienceItemsProps,
  ExperienceSelectedType,
};
