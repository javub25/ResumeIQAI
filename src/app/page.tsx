"use client";
import { Header } from "./layouts/Header/Header";
import { ResumeResults } from "./features/Resume/presentation/components/ResumeResults";
import { AnalyzeButton } from "./features/Analysis/presentation/components/AnalyzeButton";
import { ExperienceList } from "./features/Experience/presentation/components/ExperienceList";
import { BulletInsights } from "@/app/features/Insights/presentation/components/BulletInsights";
import { TopInsights } from "@/app/features/Insights/presentation/components/TopInsights";
import { MissingKeywords } from "@/app/features/Insights/presentation/components/MissingKeywords";
import { useAnalysis } from "@/app/features/Analysis/presentation/hooks/useAnalysis";
import {Error} from "@/app/shared/components/Error";
import { ResumeDropZone } from "@/app/features/Resume/presentation/components/ResumeDropZone";

export default function Home() 
{
  const {resumeFeedback, resetFeedback, analyzeResume} = useAnalysis();

  return (
    <main className="mx-auto w-full max-w-3xl py-28 px-16">
      <Header />

      <section className="w-full mx-auto px-4 pt-8">

        <h2 className="text-center mt-3 text-[13px] text-white">
          Experience level
        </h2>

        <ExperienceList
          resetAnalysis={resetFeedback}
        />

        <ResumeDropZone
          resetAnalysis={resetFeedback}
        />

        {resumeFeedback.error &&
          <Error 
              message={resumeFeedback.error} 
          />
        }

        <AnalyzeButton
          loading={resumeFeedback.loading}
          onClick={analyzeResume}
        />

        {resumeFeedback.result && (
          <>
            <ResumeResults result={resumeFeedback.result} />
            <TopInsights insights={resumeFeedback.result.top_improvements} />
            <BulletInsights bullets={resumeFeedback.result.bullet_improvements} />
            <MissingKeywords 
                missing_keywords={resumeFeedback.result.missing_keywords} 
                atsLevel={resumeFeedback.result.atsLevel} 
              />
          </>
        )}
      </section>
    </main>
  );
}
