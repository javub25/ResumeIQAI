import { useDroppable } from "@dnd-kit/core";
import { RESUME_DROP_ZONE_ID } from "@/app/features/Resume/domain/constants/resume.constants";

export const useResumeDropZone = () => 
{
    const { setNodeRef } = useDroppable({ id: RESUME_DROP_ZONE_ID });

    return { dropZoneRef: setNodeRef };
};