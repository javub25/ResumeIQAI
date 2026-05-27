import { useCallback } from "react";
import { useResumeFeedback } from "@/app/features/Resume/presentation/hooks/useResumeFeedback";
import { requestAnalysis } from "@/app/features/Analysis/infraestructure/services/HttpAnalysis.services";
import { resolveErrorMessage } from "@/app/shared/utils/shared.errors.utils";
import { getResumeInput } from "@/app/features/Resume/presentation/utils/resume.display.utils";
import { useExperienceStore } from "@/app/features/Experience/presentation/hooks/useExperienceStore";

export const useAnalysis = () => 
{
  const { resumeExperience} = useExperienceStore();
  const { resumeFeedback, setLoading, setResult, setError, resetFeedback } = useResumeFeedback();
  
  const analyzeResume = useCallback(async () => 
  {
    const input = getResumeInput(resumeExperience);
    
    setLoading({ loading: true });
    setError("");

    try {
      const resultFromAPI = await requestAnalysis(input);
      setResult(resultFromAPI);
    } 

    catch (error) 
    {
      setError(resolveErrorMessage(error));
    }

    finally 
    {
      setLoading({ loading: false });
    }
  }, [resumeExperience, setLoading, setResult, setError]);

  return {
    resumeFeedback,
    resetFeedback,
    analyzeResume,
  };
};