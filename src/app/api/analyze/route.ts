import type { NextRequest } from "next/server";
import { AnthropicAdapter } from "@/app/features/AI/infraestructure/adapters/anthropic.adapters";
import { AnalyzeAdapter } from "@/app/features/Analysis/infraestructure/adapters/analyze.adapters";
import { AnalyzeUseCases } from "@/app/features/Analysis/application/Analyze.useCases";
import { AnalysisReceptionist } from "@/app/api/AnalysisReceptionist";

const aiThinker = new AnthropicAdapter();
const translator = new AnalyzeAdapter(aiThinker);
const actions = new AnalyzeUseCases(translator);
const receptionist = new AnalysisReceptionist(actions);

export async function POST(request: NextRequest)
{
  return receptionist.handleAnalyzeResume(request);
}
