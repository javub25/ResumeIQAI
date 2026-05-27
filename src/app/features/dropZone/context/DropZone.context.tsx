"use client";
import { createContext, useContext } from "react";
import { DropZoneContextValue } from "@/app/features/dropZone/models/DropContext.models";

const DropZoneContext = createContext<DropZoneContextValue | null>(null);

const useDropZoneContext = (): DropZoneContextValue => 
{
  const context = useContext(DropZoneContext);

  if(context)
  {
    return context;
  }
  else 
  {
    throw new Error("useDropZoneContext must be used within DropZoneProvider");
  }
};

const DropZoneProvider = ({children, value}: {children: React.ReactNode; value: DropZoneContextValue}) => {

  return <DropZoneContext.Provider value={value}>{children}</DropZoneContext.Provider>;
}

export { useDropZoneContext, DropZoneProvider };
