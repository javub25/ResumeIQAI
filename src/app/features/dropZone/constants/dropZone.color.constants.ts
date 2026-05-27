const UPLOAD_STATUS_BORDER_COLOR = {
  DRAG_ACTIVE: "border-blue-400",
  ERROR: "border-red-400",
  SUCCESS: "border-green-400",
  INACTIVITY: "border-[#ddd]",
} as const;

const UPLOAD_STATUS_BACKGROUND_COLOR = {
  DRAG_ACTIVE: "bg-blue-50",
  INACTIVITY: "bg-white",
} as const;

const DROP_ZONE_STYLES = {
  idle: {
    borderColor: UPLOAD_STATUS_BORDER_COLOR.INACTIVITY,
    backgroundColor: UPLOAD_STATUS_BACKGROUND_COLOR.INACTIVITY,
  },
  error: {
    borderColor: UPLOAD_STATUS_BORDER_COLOR.ERROR,
    backgroundColor: UPLOAD_STATUS_BACKGROUND_COLOR.INACTIVITY,
  },
  success: {
    borderColor: UPLOAD_STATUS_BORDER_COLOR.SUCCESS,
    backgroundColor: UPLOAD_STATUS_BACKGROUND_COLOR.INACTIVITY,
  },
  dragActive: {
    borderColor: UPLOAD_STATUS_BORDER_COLOR.DRAG_ACTIVE,
    backgroundColor: UPLOAD_STATUS_BACKGROUND_COLOR.DRAG_ACTIVE,
  },
} as const;


export { DROP_ZONE_STYLES };
