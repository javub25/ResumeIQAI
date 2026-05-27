import { DropZoneContextValue } from "@/app/features/dropZone/models/DropContext.models";
import * as DropZoneContextModule from "@/app/features/dropZone/context/DropZone.context";
import { mockResumeLoadedContext } from "@/app/features/Resume/presentation/__tests__/resume.mocks";

const createMockDropZoneContext = (
  overrides: Partial<DropZoneContextValue> = {}
): DropZoneContextValue => ({
  uploadState: { uploadedFile: undefined, status: "idle", errorMessage: "" },
  isDraggingOver: false,
  dropZoneRef: jest.fn(),
  onNativeDragOver: jest.fn(),
  onNativeDragLeave: jest.fn(),
  onNativeDrop: jest.fn(),
  onFileInputChange: jest.fn(),
  onRemoveFile: jest.fn(),
  ...overrides,
});

const mockUseDropZoneContext = jest.spyOn(DropZoneContextModule, "useDropZoneContext");

const mockDropZoneState = (state: 'creation' | 'loaded', customProps: Partial<DropZoneContextValue> = {}) => 
{
  const states = {
    creation: createMockDropZoneContext(),
    loaded: mockResumeLoadedContext(),
  };

  const finalState = {
    ...states[state],
    ...customProps,
  };
  
  mockUseDropZoneContext.mockReturnValue(finalState);

  return finalState;
};

export {
  mockDropZoneState,
  createMockDropZoneContext
}


