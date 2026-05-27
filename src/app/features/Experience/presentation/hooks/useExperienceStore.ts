import { create } from "zustand";
import { ResumeFileExperience } from "@/app/features/Resume/domain/models/ResumeFile.models";
import { ExperienceLevel } from "@/app/features/Experience/domain/models/Experience.models";

interface ExperienceStoreActions {
  setResumeText: (text: string) => void;
  setExperience: (experience: ExperienceLevel) => void;
}
export interface ExperienceStore {
  resumeExperience: ResumeFileExperience;
  actions: ExperienceStoreActions;
}

export const useExperienceStore = create<ExperienceStore>((set) => ({

  resumeExperience: {
    resumeText: "",
    experience: "mid",
    activeExperienceId: null,
  },

  actions: {
    setResumeText: (text) =>
      set((state) => ({
      resumeExperience: {
        ...state.resumeExperience,
          resumeText: text,
        },
      })),

      setExperience: (experience) =>
        set((state) => ({
          resumeExperience: {
            ...state.resumeExperience,
            experience,
            activeExperienceId: experience,
          },
      })),
    }
}));

  