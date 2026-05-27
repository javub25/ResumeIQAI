
import { ExperienceLevel } from "@/app/features/Experience/domain/models/Experience.models";
import { AnalyzeAdapter } from "@/app/features/Analysis/infraestructure/adapters/analyze.adapters";
import { AnalysisHistory } from "@/app/api/AnalysisHistory";
import { isValidExperience } from "@/app/features/Experience/domain/rules/Experience.rules";
import { getResumeLength } from "@/app/features/Resume/domain/utils/resume.length.utils";

export class AnalyzeUseCases
{
    constructor(
        private readonly analyzeAdapter: AnalyzeAdapter,     
        private analysisHistory = new AnalysisHistory()
    ) {}
 
    analyze = async (resumeText: string, experienceLevel: ExperienceLevel) =>
    {
        if(getResumeLength({resumeText})<= 0)
        {
            throw new Error("RESUME_TEXT_REQUIRED");
        }

        const validatedAnalysisLevel = this.ensureValidAnalysisLevel(experienceLevel);

        const analysisIdentifier = this.generateAnalysisIdentifier({resumeText, experience: validatedAnalysisLevel});

        const historicalReview = this.analysisHistory.getSavedHistory(analysisIdentifier);

        if(historicalReview) 
        {
            return historicalReview;
        }

        return this.getNewAnalysis(resumeText, validatedAnalysisLevel, analysisIdentifier);
    };

    private ensureValidAnalysisLevel(level: ExperienceLevel): ExperienceLevel
    {
        if(isValidExperience(level))
        {
            return level;
        }
        return "mid";
    }

    private generateAnalysisIdentifier(input: { resumeText: string; experience: ExperienceLevel }): string {
        const { resumeText, experience } = input;
        const inputSource = `${resumeText}:${experience}`;
    
        let signatureValue = 0;

        for (let i = 0; i < inputSource.length; i++) 
        {
            const charCode = inputSource.charCodeAt(i);
        
            signatureValue = (signatureValue << 5) - signatureValue + charCode;
            signatureValue |= 0;
        }
        return Math.abs(signatureValue).toString(36);
    }

    private getNewAnalysis = async(resumeText: string, experienceLevel: ExperienceLevel, analysisIdentifier: string) => {
        const newAnalysis = await this.analyzeAdapter.getAnalysis(resumeText, experienceLevel);

        this.analysisHistory.saveHistory(analysisIdentifier, newAnalysis);

        return newAnalysis;
    }
}