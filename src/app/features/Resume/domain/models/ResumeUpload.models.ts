import { WithLoading } from "@/app/shared/models/shared.models";

type ResumeUploadStatus = "idle" | "processing" | "success" | "error";

interface ResumeUploadState {
  uploadedFile: File | undefined;
  status: ResumeUploadStatus;
  errorMessage: string;
}

interface ResumeUploadSubmission extends WithLoading {
  hasContent: boolean;
  hasSelectedExperience: boolean;
}

export type {
  ResumeUploadStatus,
  ResumeUploadState,
  ResumeUploadSubmission,
}
