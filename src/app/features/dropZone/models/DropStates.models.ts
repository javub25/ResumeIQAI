import { ResumeUploadState } from "@/app/features/Resume/domain/models/ResumeUpload.models";

export interface DropZoneInactivyState {
  isDraggingOver: boolean;
  onBrowseClick: () => void;
}

export interface DropZoneFileLoadedState {
  uploadState: ResumeUploadState;
  onRemoveFile: () => void;
}