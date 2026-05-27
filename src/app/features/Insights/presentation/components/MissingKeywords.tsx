import { InsightsType } from "@/app/features/Insights/domain/models/Insights.models";
export const MissingKeywords = ({ missing_keywords, atsLevel }: InsightsType) =>
{
  if(missing_keywords.length > 0)
  {
    return (
      <article className="rounded-xl border border-[#eee] bg-white p-6">
        <h2 className="mb-1 text-[15px] font-semibold text-[#1a1a2e]">
          Missing ATS keywords
        </h2>

        <p className="mb-4 text-[12px] text-[#999]">
          Add these to improve ATS pass rates for {atsLevel} roles
        </p>

        <ul className="flex flex-wrap gap-2">
            {missing_keywords.map((keyword, index) => (
              <li key={index}>
                <span className="rounded-full border border-[#d0dff8]bg-[#f1f5ff] px-3 py-1.5
                  font-sans text-[12px] text-[#185FA5]">
                  {keyword}
                </span>
            </li>
            ))}
        </ul>
      </article>
    );
  }
  return null;  
};