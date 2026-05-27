import { WithResetAnalysis } from '@/app/features/Analysis/domain/models/Analysis.models';
import '../styles/experience.styles.css';
import { EXPERIENCES_LEVEL_YEARS } from "@/app/features/Experience/presentation/constants/Experience.constants";
import { ExperienceItem } from "@/app/features/Experience/presentation/components/ExperienceItem";

export const ExperienceList = ({ resetAnalysis }: WithResetAnalysis) => {
  return (
    <ul className="experience-selection-context flex items-center justify-center flex-wrap gap-6 mt-7 mb-30">
      {EXPERIENCES_LEVEL_YEARS.map((profile) => (
        
        <ExperienceItem 
          key={profile.id} 
          profile={profile} 
          resetAnalysis={resetAnalysis} 
        />
      ))}
    </ul>
  );
};