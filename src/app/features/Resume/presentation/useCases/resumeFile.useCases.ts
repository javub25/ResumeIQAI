import { RemoveUploadedResumeType, ProcessUploadedResumePDFType, RejectResumeUploadType } from "@/app/features/Resume/presentation/models/ResumeUpload.userInterface.models";
import { processUploadedPdf } from "@/app/features/Resume/presentation/utils/resume.pdf.utils";
import { isResumePdfFile } from "@/app/features/Resume/domain/rules/Resume.rules";

export class ResumeFileUseCases
{
    processValidPdfFile = async ({ file, setUploadState, setResumeText, resetAnalysis }: ProcessUploadedResumePDFType): Promise<void> =>
    {
        setUploadState({ uploadedFile: file, status: "processing", errorMessage: "" });
        resetAnalysis();

        try
        {
            const readyToSendText = await processUploadedPdf(file);
            setResumeText(readyToSendText);
            setUploadState((prev) => ({ ...prev, status: "success" }));
        }
        catch
        {
            setUploadState((prev) => ({
                ...prev,
                status: "error",
                errorMessage: "Failed to read the PDF. Please try another file.",
            }));
        }
    };

    rejectInvalidFile = ({ setUploadState }: RejectResumeUploadType): void =>
    {
        setUploadState({ uploadedFile: undefined, status: "error", errorMessage: "Only PDF files are accepted." });
    };

    removeUploadedFile = ({ setUploadState, setResumeText, resetAnalysis }: RemoveUploadedResumeType): void =>
    {
        setResumeText("");
        resetAnalysis();
        setUploadState({ uploadedFile: undefined, status: "idle", errorMessage: "" });
    };

    processFile = async ({ file, setUploadState, setResumeText, resetAnalysis }: ProcessUploadedResumePDFType): Promise<void> =>
    {
        if (file && isResumePdfFile(file))
        {
            await this.processValidPdfFile({ file, setUploadState, setResumeText, resetAnalysis });
        }
        else
        {
            this.rejectInvalidFile({ setUploadState });
        }
    };
}