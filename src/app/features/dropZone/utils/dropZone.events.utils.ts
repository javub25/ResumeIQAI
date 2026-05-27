import { WithEventType } from "@/app/shared/models/shared.models";

const stopBrowserDefaultBehavior = ({e}: WithEventType<React.DragEvent>): void => 
{
    e.preventDefault();
};
    
const getDroppedFile = (droppedFileEvent: React.DragEvent) => 
{
    return droppedFileEvent.dataTransfer.files[0];
}

const getSelectedFile = (selectedFileEvent: React.ChangeEvent<HTMLInputElement>) => 
{
    return selectedFileEvent.target.files?.[0];
}
const deleteSelectedFile = (selectedFileEvent: React.ChangeEvent<HTMLInputElement>, selectedFile: File): void => 
{
    if(selectedFile)
    {
        selectedFileEvent.target.value = "";
    }
}

export { stopBrowserDefaultBehavior, getDroppedFile, getSelectedFile, deleteSelectedFile };