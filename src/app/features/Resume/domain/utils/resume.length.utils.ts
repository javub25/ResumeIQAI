
import { WithResumeText } from "@/app/features/Resume/domain/models/ResumeFile.models";

export const getResumeLength = ({resumeText}: WithResumeText): number =>
{
  const resumeLength = resumeText.trim().length;

  return resumeLength;
}