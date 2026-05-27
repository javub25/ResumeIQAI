import { 
    createMockDropZoneContext,
} from "@/app/features/dropZone/__tests__/dropZoneContext.mocks";

const mockUploadedPdfResume = new File(["resume content"], "resume.pdf", {
  type: "application/pdf",
});


const mockResumeLoadedContext = ({ onRemoveResumeMock }: { onRemoveResumeMock?: jest.Mock } = {}) =>
  createMockDropZoneContext({
    uploadState: { uploadedFile: mockUploadedPdfResume, status: "success", errorMessage: "" },
    ...(onRemoveResumeMock && { onRemoveFile: onRemoveResumeMock }),
  });

export {
    mockResumeLoadedContext,
}
