
import { calculateTrackCoverage } from "@/app/features/Resume/domain/utils/resume.calculate.utils";
import { getResumeScoreColor } from "@/app/features/Resume/presentation/utils/resume.display.utils";

export const ResumeScoreRing = ({ score }: { score: number }) => 
{
  const scoreColor = getResumeScoreColor(score);
  const trackCoverage = calculateTrackCoverage(score);

  return (
    <svg width="110" height="110" viewBox="0 0 110 110">
      <circle cx="55" cy="55" r="44" fill="none" stroke="#e5e5e5" strokeWidth="8" />
      
      <circle
          cx="55" 
          cy="55" 
          r="44" 
          fill="none"
          stroke={scoreColor?.color} 
          strokeWidth="8"
          strokeDasharray={trackCoverage}
          strokeLinecap="round"
          transform="rotate(-90 55 55)"
          className="transition-all duration-800 ease-in-out"
      />
      
      <text x="55" y="55" dy="-2" textAnchor="middle" fontSize="22" fontWeight="600" fill={scoreColor?.color}>
        {score}
      </text>
      
      <text x="55" y="55" dy="14" textAnchor="middle" fontSize="11" fill="#888">
        /100
      </text>
    </svg>
  );
};