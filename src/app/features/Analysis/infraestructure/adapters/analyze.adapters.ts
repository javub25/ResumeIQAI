import { ExperienceLevel } from "@/app/features/Experience/domain/models/Experience.models";
import { ANTHROPIC_CONFIGURATION } from "@/app/features/AI/infraestructure/config/anthropic.config";
import { EXPERIENCE_LEVEL_DESCRIPTIONS } from "@/app/features/Experience/presentation/constants/Experience.constants";
import { AnthropicAdapter } from "@/app/features/AI/infraestructure/adapters/anthropic.adapters";
import { getAnthropicTextFromResponse } from "@/app/features/AI/infraestructure/mappers/anthropic.mappers";

export class AnalyzeAdapter 
{    
    constructor(private readonly aiAdapter: AnthropicAdapter) {}

    getAnalysis = async (text: string, level: ExperienceLevel) =>
    {
        const prompt = this.createMessagePrompt(text, level);

        const responseMessage = await this.aiAdapter.sendMessagePrompt(
            ANTHROPIC_CONFIGURATION.MODEL, 
            ANTHROPIC_CONFIGURATION.MAX_TOKENS, 
            prompt
        );

        const anthropicText = getAnthropicTextFromResponse(responseMessage);

        try {
            return JSON.parse(anthropicText);
        } catch {
            throw new Error(`Anthropic returned non-JSON response: ${anthropicText.slice(0, 200)}`);
        }
    };

    private createMessagePrompt = (resumeText: string, experienceLevel: ExperienceLevel) =>
    {
        const { createPrompt } = ANTHROPIC_CONFIGURATION;
        const experienceContext = EXPERIENCE_LEVEL_DESCRIPTIONS[experienceLevel];
    
        return createPrompt(resumeText, experienceLevel, experienceContext);
    }
}