import { ResumeScoreRing } from "./ResumeScoreRing";
import { Badge } from "@/app/shared/components/Badge";
import { ResumeFileResult } from "@/app/features/Resume/domain/models/ResumeFile.models";
import { useResumeScore } from "@/app/features/Resume/presentation/hooks/useResumeScore";


export const ResumeResults = ({ result }: { result: ResumeFileResult }) => 
{
  const scoreStatus = useResumeScore(result.score);

  return (
    <div className="flex items-center gap-8 rounded-xl border border-[#eee] bg-white p-6 mb-6">
      <ResumeScoreRing score={result.score} />
  
      <div>
        <div className="flex flex-wrap gap-2 mb-2">
          <Badge type={scoreStatus}>Score: {result.score}/100</Badge>
          <Badge type="info">{result.atsLevel}</Badge>
        </div>
    
        <p className="font-sans text-sm text-[#444] leading-relaxed m-0">
          {result.summary}
        </p>
      </div>
    </div>
  );
};
