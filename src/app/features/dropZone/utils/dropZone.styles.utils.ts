import {
    DROP_ZONE_STYLES,
} from "@/app/features/dropZone/constants/dropZone.color.constants";

import { ResumeUploadStatus } from "@/app/features/Resume/domain/models/ResumeUpload.models";


export const getDropZoneStyles = (isDraggingOver: boolean, status: ResumeUploadStatus) => 
{
  if (isDraggingOver) 
  {
    return DROP_ZONE_STYLES.dragActive;
  }

  if(status === "processing")
  {
    return DROP_ZONE_STYLES.idle;
  }

  return DROP_ZONE_STYLES[status];
}