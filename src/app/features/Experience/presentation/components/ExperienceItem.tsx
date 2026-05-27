import Image from "next/image";
import { useExperienceStore } from "@/app/features/Experience/presentation/hooks/useExperienceStore";
import { ExperienceItemsProps } from "@/app/features/Experience/presentation/models/Experience.userInterface.models";
import { ExperienceUseCases } from "@/app/features/Experience/application/useCases/Experience.useCases";

const { selectExperience } = new ExperienceUseCases();

export const ExperienceItem = ({ profile, resetAnalysis }: ExperienceItemsProps) => {
  
  const { id, role, years, icon } = profile;

  const setExperience = useExperienceStore((state) => state.actions.setExperience);
  const activeExperienceId = useExperienceStore((state) => state.resumeExperience.activeExperienceId);
  
  const isSelected = activeExperienceId === id;

  return (
    <li className="w-fit md:h-fit list-none">
      <button
        type="button"
        role="radio"
        aria-checked={isSelected}
        aria-label={`Select ${role} experience level: ${years}`}
        className="experience-selection-card"
        onClick={() => selectExperience({ ...profile, setExperience, resetAnalysis })}
      >
        <div className="experience-selection-card__badge-frame">
          <Image
            src={icon}
            alt={`${role} experience icon`}
            width={48}
            height={48}
            priority={true}
            className="experience-selection-card__topic-image"
          />
        </div>

        <span className="block">{role}</span>

        <small className="mt-0.5 block text-[11px] opacity-70">
          {years}
        </small>
      </button>
    </li>
  );
};