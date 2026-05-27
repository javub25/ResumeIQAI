import {
  DROP_ZONE_TEXT,
} from "@/app/features/dropZone/constants/dropZone.text.constants";

export const getDropZoneText = () => 
{
  return {
    ...DROP_ZONE_TEXT
  } 
}

export const getDropZoneStatusText = (status: string) => 
{
  const { PROCESSING_STATUS, SUCCESS_STATUS, INACTIVE_STATUS } = getDropZoneText();

  switch (status) {
    case "processing":
      return PROCESSING_STATUS;
    case "success":
      return SUCCESS_STATUS;
    default:
      return INACTIVE_STATUS;
  }
}
