type ExperienceLevel = "junior" | "mid" | "senior";

type WithActiveExperienceId = {
  activeExperienceId: ExperienceLevel | null;
};

interface WithExperience extends WithActiveExperienceId {
  experience: ExperienceLevel;
}

export type { ExperienceLevel, WithExperience, WithActiveExperienceId };
