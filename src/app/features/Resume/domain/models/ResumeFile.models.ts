import { WithExperience } from "@/app/features/Experience/domain/models/Experience.models";
import { AnalysisType } from "@/app/features/Analysis/domain/models/Analysis.models";
import { WithBadge } from "@/app/shared/models/shared.models";


type WithResumeText = {
  resumeText: string;
};

type WithSetResumeText = {
  setResumeText: (text: string) => void;
};

type ResumeFileExperience = WithResumeText & WithExperience;

type ResumeFileResult = Pick<AnalysisType, "score" | "atsLevel" | "summary">;

type ResumeFileScoreColor = {
  minScore: number;
  color: string;
  status: WithBadge["type"];
};

export type {
    WithResumeText,
    WithSetResumeText,
    ResumeFileExperience,
    ResumeFileResult,
    ResumeFileScoreColor
};