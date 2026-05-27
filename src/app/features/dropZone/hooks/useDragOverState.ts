import { useState } from "react";

export const useDragOverState = () => 
{
    const [isDraggingOver, setIsDraggingOver] = useState<boolean>(false);
    
    return { isDraggingOver, setIsDraggingOver };
};