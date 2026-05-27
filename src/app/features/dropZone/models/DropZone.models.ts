import { WithEventType } from "@/app/shared/models/shared.models";

type DropFileEventType = WithEventType<React.DragEvent> & SetIsDraggingType;

type ActivateOverType = DropFileEventType;

type DesactivateDragOverType = SetIsDraggingType;

type SetIsDraggingType = 
{
  setIsDraggingOver: (value: boolean) => void;
}

export type {
  DropFileEventType,
  ActivateOverType,
  DesactivateDragOverType,
  SetIsDraggingType
}