import { RESUME_SCORE_COLORS } from "@/app/features/Resume/presentation/constants/ResumeScore.constants";
import { ResumeFileExperience } from "@/app/features/Resume/domain/models/ResumeFile.models";

export const getResumeScoreColor = (score: number) => 
{
  const scoreColor = RESUME_SCORE_COLORS.find((color) => score >= color.minScore);

  return scoreColor;
};

export const getResumeInput = (resumeExperience: ResumeFileExperience): ResumeFileExperience =>
{
  const { resumeText, experience, activeExperienceId } = resumeExperience;
  return { resumeText, experience, activeExperienceId };
};