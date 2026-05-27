import { PromptServices } from "@/app/features/AI/infraestructure/services/prompt.services";

export const ANTHROPIC_CONFIGURATION =
{
  MODEL: "claude-sonnet-4-6",
  MAX_TOKENS: 700,
  createPrompt: (resumeText: string, profile: string, profileContext: string): string =>
    PromptServices.system + 
    PromptServices.job(profile, profileContext) + 
    PromptServices.rules + 
    PromptServices.output + 
    PromptServices.resume(resumeText),
};