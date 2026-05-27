"use client";
import { DndContext} from "@dnd-kit/core";
import { WithResetAnalysis } from "@/app/features/Analysis/domain/models/Analysis.models";
import { DropZoneProvider } from "@/app/features/dropZone/context/DropZone.context";
import { useResumeFileUpload} from "@/app/features/Resume/presentation/hooks/useResumeFileUpload";
import { DropZoneArea } from "@/app/features/dropZone/components/DropZoneArea";
import { DROP_ZONE_TEXT } from "@/app/features/dropZone/constants/dropZone.text.constants";

export const ResumeDropZone = ({ resetAnalysis }: WithResetAnalysis) => {
  
  const dropZoneState = useResumeFileUpload({ resetAnalysis });
  const { uploadState } = dropZoneState;

  return (
    <DndContext>    
      <article className="my-6">
        <p className="mb-2 text-[13px] text-white">{DROP_ZONE_TEXT.SECTION_LABEL}</p>

        <DropZoneProvider value={dropZoneState}>
          <DropZoneArea />
        </DropZoneProvider>

        {uploadState.errorMessage && (
          <p className="mt-1 text-[11px] text-red-400">{uploadState.errorMessage}</p>
        )}

        {uploadState.status === "success" && (
          <p className="mt-1 text-[11px] text-white">{DROP_ZONE_TEXT.EXTRACTION_SUCCESS}</p>
        )}
      </article>
    </DndContext>
  );
};
