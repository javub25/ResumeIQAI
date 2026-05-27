
import { ErrorType } from "@/app/shared/models/shared.models";

export const Error = ({message}: ErrorType) => 
{
  
  return (
    <div className="mb-4 rounded-lg border border-[#eecbc1] bg-[#FAECE7] px-4 py-2.5
    text-[13px] text-[#993C1D]">
      <strong>Error: </strong>{message}
    </div>
  );
};