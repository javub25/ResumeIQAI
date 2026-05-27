import { useMemo } from "react";
import { getResumeScoreColor } from "@/app/features/Resume/presentation/utils/resume.display.utils";

export const useResumeScore = (score: number) => 
{
  return useMemo(() => 
  {
    const scoreColor = getResumeScoreColor(score);
    const scoreStatus = scoreColor?.status;

    return scoreStatus;

  }, [score]);
};