import {
  useExperienceStore,
  ExperienceStore,
} from "@/app/features/Experience/presentation/hooks/useExperienceStore";

import { ExperienceLevel} from "@/app/features/Experience/domain/models/Experience.models";
import { ExperienceOption } from "@/app/features/Experience/presentation/models/Experience.userInterface.models";

function applyExperienceStoreMock(resumeText: string, activeExperienceId: ExperienceLevel | null, actions: Partial<ExperienceStore["actions"]> = {})
{
  const state: ExperienceStore = 
  {
    resumeExperience: { resumeText, activeExperienceId, experience: "mid" },
    actions: { setResumeText: jest.fn(), setExperience: jest.fn(), ...actions },
  };

  jest.mocked(useExperienceStore).mockImplementation((selector) => selector(state));
}

const juniorExperienceProfileMock: ExperienceOption = 
{
  id: "junior",
  role: "Junior",
  years: "0–2 years",
  icon: "/icons/junior.svg",
};

export {
  applyExperienceStoreMock,
  juniorExperienceProfileMock
}