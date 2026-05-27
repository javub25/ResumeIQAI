import {DropZoneInactivyState} from "@/app/features/dropZone/models/DropStates.models";
import { getDropZoneText } from "@/app/features/dropZone/utils/dropZone.text.utils";

export const DropZoneInactivity = ({ isDraggingOver, onBrowseClick }: DropZoneInactivyState) => 
{
  const { CLICK_TO_BROWSE_HINT, DRAG_ACTIVE_HINT, FILE_TYPE_RESTRICTION } = getDropZoneText();

  return ( 
    <button
      type="button"
      onClick={onBrowseClick}
      className="w-full flex flex-col items-center gap-2 px-4 py-8 cursor-pointer">

      <span className="text-3xl">{isDraggingOver ? "⬇️" : "📎"}</span>
    
      <p className="text-[13px] text-[#555]">
        {isDraggingOver ? DRAG_ACTIVE_HINT : CLICK_TO_BROWSE_HINT}
      </p>
      <p className="text-[11px] text-gray-400">{FILE_TYPE_RESTRICTION}</p>
  </button>
  )
};
