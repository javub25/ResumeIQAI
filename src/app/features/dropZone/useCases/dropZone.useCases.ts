import { 
    ActivateOverType,
    DesactivateDragOverType,
 } from "@/app/features/dropZone/models/DropZone.models";
 
import { stopBrowserDefaultBehavior} from "@/app/features/dropZone/utils/dropZone.events.utils";
 
export class DropUseCases 
{
    activateDragOverState = ({e, setIsDraggingOver}: ActivateOverType): void =>
    {
      stopBrowserDefaultBehavior({e});

      setIsDraggingOver(true);
    };

    desactivateDragOverState = ({setIsDraggingOver}: DesactivateDragOverType): void =>
    {
      setIsDraggingOver(false);
    };
}