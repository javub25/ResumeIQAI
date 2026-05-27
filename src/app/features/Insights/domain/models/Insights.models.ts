import { AnalysisType } from "@/app/features/Analysis/domain/models/Analysis.models";

interface BulletInsightType {
  original: string;
  improved: string;
}

interface TopInsightsType {
  insights: string[];
}

interface BulletInsightsProps {
  bullets: BulletInsightType[];
}

type InsightsType = Pick<AnalysisType, "missing_keywords" | "atsLevel">;


export type {
  BulletInsightType,
  TopInsightsType,
  BulletInsightsProps,
  InsightsType
};