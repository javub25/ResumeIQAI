import { NextRequest } from "next/server";
import { AnalyzeUseCases } from "@/app/features/Analysis/application/Analyze.useCases";
import { resolveErrorMessage } from "@/app/shared/utils/shared.errors.utils";

export class AnalysisReceptionist
{
    constructor(private analyzeUseCase: AnalyzeUseCases) {}

    handleAnalyzeResume = async (request: NextRequest): Promise<Response> =>
    {
        try
        {
            const { resumeText, experience } = await this.getRequestBody(request);

            const analysisData = await this.analyzeUseCase.analyze(resumeText, experience);

            return this.sendResponseStatus(200, analysisData);
        }

        catch (resumeError)
        {
            console.error("[AnalysisReceptionist] handleAnalyzeResume error:", resumeError);

            return this.sendResponseStatus
            (
                500,
                this.createErrorResponse(
                    resumeError,
                    "Analysis failed."
                )
            );
        }
    }

    private createErrorResponse = (error: unknown, message: string) =>
    {
        const errorDetails = resolveErrorMessage(error);

        return {
            error: message,
            details: errorDetails
        };
    };

    private getRequestBody = async (request: NextRequest) =>
    {
        return request.json();
    }

    private sendResponseStatus = (code: number, responseData = {}) =>
    {
        return Response.json(responseData, { status: code });
    }
}
