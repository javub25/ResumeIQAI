"use client";
import { useMemo, useState} from "react";
import { useExperienceStore } from "@/app/features/Experience/presentation/hooks/useExperienceStore";
import { WithResetAnalysis } from "@/app/features/Analysis/domain/models/Analysis.models";
import { useDragOverState } from "@/app/features/dropZone/hooks/useDragOverState";
import { useResumeDropZone } from "@/app/features/Resume/presentation/hooks/useResumeDropZone";
import { ResumeUploadEvents } from "@/app/features/Resume/presentation/events/resumeUpload.events";
import { ResumeUploadState } from "@/app/features/Resume/domain/models/ResumeUpload.models";


const useResumeFileUpload = ({ resetAnalysis }: WithResetAnalysis) => 
{
  const setResumeText = useExperienceStore((state) => state.actions.setResumeText);
  
  const [uploadState, setUploadState] = useState<ResumeUploadState>({
        uploadedFile: undefined,
        status: "idle",
        errorMessage: "",
    });

  const { isDraggingOver, setIsDraggingOver } = useDragOverState();

  const { dropZoneRef} = useResumeDropZone();

  const actions = useMemo(() => {
    return new ResumeUploadEvents({
      setUploadState,
      setIsDraggingOver,
      setResumeText,
      resetAnalysis,
    });
  }, [setUploadState, setIsDraggingOver, setResumeText, resetAnalysis]);

  return { uploadState, isDraggingOver, dropZoneRef, ...actions };
};

export { useResumeFileUpload };