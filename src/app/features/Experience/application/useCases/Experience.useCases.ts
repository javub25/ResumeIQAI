import { ExperienceSelectedType } from "@/app/features/Experience/presentation/models/Experience.userInterface.models";

export class ExperienceUseCases
{
    selectExperience = ({id, setExperience, resetAnalysis}: ExperienceSelectedType): void =>
    {
      setExperience(id);
      resetAnalysis();
    };  
}