import { ResumeUploadSubmission } from "@/app/features/Resume/domain/models/ResumeUpload.models";
import { RESUME_PDF_CONTENT_TYPE } from "@/app/features/Resume/domain/constants/resume.constants";
import { AnalysisDisabledButton } from "@/app/features/Analysis/presentation/components/Analysis.types";

const isResumePdfFile = (file: File): boolean => 
{
  const fileType = file.type;
   
  if(fileType === RESUME_PDF_CONTENT_TYPE) 
  {
    return true;
  }

  return false;
}

const isResumeSubmissionReady = ({loading, hasContent, hasSelectedExperience}: ResumeUploadSubmission): boolean => 
{
  const isFormValid = hasContent && hasSelectedExperience;
  const hasFinishedLoading = loading === false;

  return isFormValid && hasFinishedLoading;
}

const isResumeSubmitDisabled = ({loading, resumeText, activeExperienceId}: AnalysisDisabledButton): boolean => 
{
  const hasContent = Boolean(resumeText);
  const hasSelectedExperience = Boolean(activeExperienceId);

  const isReadyToSubmit = isResumeSubmissionReady({loading, hasContent, hasSelectedExperience});

  if(isReadyToSubmit === false) 
  {
    return true;
  }
  return false;
}

export {
  isResumeSubmitDisabled,
  isResumePdfFile,
}