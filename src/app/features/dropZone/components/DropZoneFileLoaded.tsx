import {
  DropZoneFileLoadedState
} from "@/app/features/dropZone/models/DropStates.models";

import { getDropZoneStatusText, getDropZoneText } from "@/app/features/dropZone/utils/dropZone.text.utils";
import { getFileSizeInKB, getUploadedFileInfo } from "@/app/features/dropZone/utils/dropZone.file.utils";

export const DropZoneFileLoaded = ({ uploadState, onRemoveFile }: DropZoneFileLoadedState) => 
{
  const {status, uploadedFile} = uploadState;
  
  const { size, name } = getUploadedFileInfo(uploadedFile);
  const { REMOVE_FILE_ACTION } = getDropZoneText();
  const dropZoneStatusText = getDropZoneStatusText(status);
  const fileSize = getFileSizeInKB(size);
  
  return (
    <div className="flex items-center justify-between px-4 py-4">
    <figure className="flex items-center gap-3 min-w-0 m-0">
      <span className="text-red-500 text-xl shrink-0" aria-hidden="true">📄</span>
      <figcaption className="min-w-0">
        <p className="text-[13px] font-medium text-[#333] truncate">
          {name}
        </p>
        <p className="text-[11px] text-gray-400">
          {fileSize}
          {dropZoneStatusText}
        </p>
      </figcaption>
    </figure>
    <button
      type="button"
      onClick={onRemoveFile}
      className="ml-3 shrink-0 text-[12px] text-gray-400 hover:text-red-500 transition-colors underline cursor-pointer"
    >
      {REMOVE_FILE_ACTION}
    </button>
  </div>
  );
}