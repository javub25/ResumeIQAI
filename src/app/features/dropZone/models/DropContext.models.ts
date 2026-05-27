import { ResumeUploadState } from "@/app/features/Resume/domain/models/ResumeUpload.models";
import { WithEventType } from "@/app/shared/models/shared.models";

export interface DropZoneContextValue {
  uploadState: ResumeUploadState;
  isDraggingOver: boolean;
  dropZoneRef: (node: HTMLElement | null) => void;
  onNativeDragOver: ({e}: WithEventType<React.DragEvent>) => void;
  onNativeDragLeave: () => void;
  onNativeDrop: ({e}: WithEventType<React.DragEvent>) => void;
  onFileInputChange: ({e}: WithEventType<React.ChangeEvent<HTMLInputElement>>) => void;
  onRemoveFile: () => void;
}