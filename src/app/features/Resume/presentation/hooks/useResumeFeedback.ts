import { useState, useCallback} from "react";
import { ResumeUploadFeedback } from "@/app/features/Resume/presentation/models/ResumeUpload.userInterface.models";
import { WithLoading } from "@/app/shared/models/shared.models";
import { AnalysisType } from "@/app/features/Analysis/domain/models/Analysis.models";
export const useResumeFeedback = () =>
{
    const [resumeFeedback, setResumeFeedback] = useState<ResumeUploadFeedback>({
        loading: false,
        result: null,
        error: "",
    })

    const setLoading = ({loading}: WithLoading) => 
    {
        setResumeFeedback((prev) => ({ ...prev, loading }));
    };

    const setResult = (result: AnalysisType) => 
    {
        setResumeFeedback((prev) => ({ ...prev, result }));
    };

    const setError = (error: string) => 
    {
        setResumeFeedback((prev) => ({ ...prev, error }));
    };


     const resetFeedback= useCallback(() => {
        setResumeFeedback({
            loading: false,
            result: null,
            error: "",
        });
    }, [setResumeFeedback]);

    return {
        resumeFeedback, 
        setLoading,
        setResult,
        setError,
        resetFeedback
    };
};
