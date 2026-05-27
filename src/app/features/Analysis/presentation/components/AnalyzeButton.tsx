import { useExperienceStore } from "@/app/features/Experience/presentation/hooks/useExperienceStore";
import { isResumeSubmitDisabled } from "@/app/features/Resume/domain/rules/Resume.rules";
import { AnalysisButtonProps } from "@/app/features/Analysis/presentation/components/Analysis.types";
import "../styles/analysis.styles.css";

export const AnalyzeButton = ({ onClick, loading }: AnalysisButtonProps) => {
  
  const { resumeText, activeExperienceId } = useExperienceStore((state) => state.resumeExperience);
  
  const isDisabled = isResumeSubmitDisabled({loading, resumeText, activeExperienceId});

  return (
    <button
      onClick={onClick}
      aria-label="Analyze Resume"
      disabled={isDisabled}
      className={`AnalyzeButton ${isDisabled ? "AnalyzeButtonInactive" : "AnalyzeButtonActive"}`}>
      {loading ? "Analyzing your Resume…" : "Analyze Resume"}
    </button>
  );
};
