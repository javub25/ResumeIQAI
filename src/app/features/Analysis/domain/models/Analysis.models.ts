import { BulletInsightType } from "@/app/features/Insights/domain/models/Insights.models";

type WithResetAnalysis = {
  resetAnalysis: () => void;
};

interface AnalysisType {
  score: number;
  atsLevel: string;
  summary: string;
  top_improvements: string[];
  bullet_improvements: BulletInsightType[];
  missing_keywords: string[];
}

export type {
  AnalysisType,
  WithResetAnalysis,
};