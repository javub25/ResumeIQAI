import { ResumeFileUseCases } from "@/app/features/Resume/presentation/useCases/resumeFile.useCases";
import { DropUseCases } from "@/app/features/dropZone/useCases/dropZone.useCases";
import { ResumeUploadDependencies } from "@/app/features/Resume/presentation/models/ResumeUpload.userInterface.models";
import { WithEventType } from "@/app/shared/models/shared.models";
import { getDroppedFile, getSelectedFile, deleteSelectedFile, stopBrowserDefaultBehavior } from "@/app/features/dropZone/utils/dropZone.events.utils";

export class ResumeUploadEvents
{
    private readonly resumeUseCases = new ResumeFileUseCases();
    private readonly dropUseCases = new DropUseCases();

    constructor(private readonly UploadDependencies: ResumeUploadDependencies) {}

    private getUploadDependencies(): ResumeUploadDependencies
    {
        return this.UploadDependencies;
    }

    public onNativeDragOver = ({ e }: WithEventType<React.DragEvent>): void =>
    {
        this.dropUseCases.activateDragOverState({
            e,
            setIsDraggingOver: this.getUploadDependencies().setIsDraggingOver,
        });
    };

    public onNativeDragLeave = (): void =>
    {
        this.dropUseCases.desactivateDragOverState({
            setIsDraggingOver: this.getUploadDependencies().setIsDraggingOver,
        });
    };

    public onNativeDrop = ({ e }: WithEventType<React.DragEvent>): void =>
    {
        stopBrowserDefaultBehavior({ e });
        this.getUploadDependencies().setIsDraggingOver(false);

        const file = getDroppedFile(e);
        const { setUploadState, setResumeText, resetAnalysis } = this.getUploadDependencies();

        this.resumeUseCases.processFile({ file, setUploadState, setResumeText, resetAnalysis });
    };

    public onFileInputChange = ({ e }: WithEventType<React.ChangeEvent<HTMLInputElement>>): void =>
    {
        const file = getSelectedFile(e);
        const { setUploadState, setResumeText, resetAnalysis } = this.getUploadDependencies();

        this.resumeUseCases.processFile({ file, setUploadState, setResumeText, resetAnalysis });

        if (file)
        {
            deleteSelectedFile(e, file);
        }
    };

    public onRemoveFile = (): void =>
    {
        const { setUploadState, setResumeText, resetAnalysis } = this.getUploadDependencies();

        this.resumeUseCases.removeUploadedFile({ setUploadState, setResumeText, resetAnalysis });
    };
}