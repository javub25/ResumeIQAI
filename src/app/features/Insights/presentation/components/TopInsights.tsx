
import { TopInsightsType } from "@/app/features/Insights/domain/models/Insights.models";

export const TopInsights = ({ insights}: TopInsightsType) => {
  
  return (
    
    <article className="mb-6 rounded-xl border border-[#eee] bg-white p-6">
      <h2 className="mb-4 font-sans text-[15px] font-semibold text-[#1a1a2e]">
        Top improvements
      </h2>

      <section className="space-y-3">
        {insights?.map((insight, index) => (
          <div key={index} className="flex items-start gap-3">
            <span
              className="flex h-5.5 w-5.5 shrink-0 items-center justify-center
                rounded-full bg-[#1a1a2e]
                text-[11px] font-bold text-[#5DCAA5]
                font-sans">
              {index + 1}
            </span>

            <p className="m-0 text-[13px] leading-relaxed text-[#444] font-sans">
              {insight}
            </p>
          </div>
        ))}
      </section>
    </article>
  );
};
