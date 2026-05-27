import { Dispatch, SetStateAction } from "react";
import { WithResetAnalysis } from "@/app/features/Analysis/domain/models/Analysis.models";
import { WithSetResumeText } from "@/app/features/Resume/domain/models/ResumeFile.models";
import { SetIsDraggingType } from "@/app/features/dropZone/models/DropZone.models";
import { WithLoading } from "@/app/shared/models/shared.models";
import { AnalysisType } from "@/app/features/Analysis/domain/models/Analysis.models";
import { ResumeUploadState } from "@/app/features/Resume/domain/models/ResumeUpload.models";

type SetResumeUploadState = {
  setUploadState: Dispatch<SetStateAction<ResumeUploadState>>;
};

type ResumeUploadDependencies = SetResumeUploadState & WithResetAnalysis & WithSetResumeText & SetIsDraggingType;

interface ProcessUploadedResumePDFType extends SetResumeUploadState, WithSetResumeText, WithResetAnalysis {
  file: File | undefined;
}

type RemoveUploadedResumeType = Omit<ProcessUploadedResumePDFType, "file">;

type RejectResumeUploadType = Pick<ProcessUploadedResumePDFType, "setUploadState">;

interface ResumeUploadFeedback extends WithLoading {
  result: AnalysisType | null;
  error: string;
}

export type {
  SetResumeUploadState,
  ResumeUploadDependencies,
  ProcessUploadedResumePDFType,
  RemoveUploadedResumeType,
  RejectResumeUploadType,
  ResumeUploadFeedback,
}
