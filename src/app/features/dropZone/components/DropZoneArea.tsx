"use client";

import { useRef } from "react";
import { RESUME_PDF_CONTENT_TYPE } from "@/app/features/Resume/domain/constants/resume.constants";
import { useDropZoneContext } from "@/app/features/dropZone/context/DropZone.context";
import { DropZoneInactivity } from "@/app/features/dropZone/components/DropZoneInactivity";
import { DropZoneFileLoaded } from "@/app/features/dropZone/components/DropZoneFileLoaded";
import { getDropZoneStyles } from "@/app/features/dropZone/utils/dropZone.styles.utils";

export function DropZoneArea() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const {
    uploadState, isDraggingOver, dropZoneRef, 
    onNativeDragOver, onNativeDragLeave,
    onNativeDrop, onFileInputChange, onRemoveFile,
  } = useDropZoneContext();

  const { borderColor, backgroundColor } = getDropZoneStyles(isDraggingOver,uploadState.status);

  return (
    <section
      ref={dropZoneRef}
      onDragOver={(e) => onNativeDragOver({ e })}
      onDragLeave={onNativeDragLeave}
      onDrop={(e) => onNativeDrop({ e })}
      className={`w-full rounded-[10px] border-2 border-dashed ${borderColor} ${backgroundColor} transition-colors duration-150`}>
      {uploadState.uploadedFile ? 
      (
          <DropZoneFileLoaded 
            uploadState={uploadState} 
            onRemoveFile={onRemoveFile} 
          />
      ) 
      : (
        <DropZoneInactivity
            isDraggingOver={isDraggingOver}
            onBrowseClick={() => fileInputRef.current?.click()}
        />
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept={RESUME_PDF_CONTENT_TYPE}
        className="hidden"
        onChange={(e) => onFileInputChange({ e })}
      />
    </section>
  );
}