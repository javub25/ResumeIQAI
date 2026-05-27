import { ResumeFileScoreColor } from "@/app/features/Resume/domain/models/ResumeFile.models";

export const RESUME_SCORE_COLORS: ResumeFileScoreColor[] = [
  { minScore: 75, color: "#1D9E75", status: "success" }, 
  { minScore: 50, color: "#BA7517", status: "warning" }, 
  { minScore: 0,  color: "#D85A30", status: "danger" }, 
];