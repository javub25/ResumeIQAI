import {WithOnClickEvent, WithLoading} from "@/app/shared/models/shared.models";
import {WithResumeText} from "@/app/features/Resume/domain/models/ResumeFile.models";
import {WithActiveExperienceId} from "@/app/features/Experience/domain/models/Experience.models";

type AnalysisButtonProps = WithOnClickEvent & WithLoading;

type AnalysisDisabledButton = WithLoading & WithResumeText & WithActiveExperienceId;

export type {
    AnalysisButtonProps,
    AnalysisDisabledButton
}