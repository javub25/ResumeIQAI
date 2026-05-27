import { BulletInsightsProps } from "@/app/features/Insights/domain/models/Insights.models";
export const BulletInsights = ({bullets}: BulletInsightsProps) => {

  const hasBullets = bullets.length > 0;

  if(hasBullets) 
  {
    return (
      <article className="mb-6 rounded-xl border border-[#eee] bg-white p-6">
        <h2 className="mb-4 font-sans text-[15px] font-semibold text-[#1a1a2e]">
          Bullet point rewrites
        </h2>

        <section>
          {bullets.map((bullet, index) => 
          {
            return (
              <div key={index} className="mb-4 pb-4">

                <span className="mb-1 block text-[12px] font-medium text-[#D85A30]">
                  Before
                </span>

                <p className="mb-2 text-[13px] italic leading-relaxed text-[#666]">
                  {bullet.original}
                </p>

                <span className="mb-1 block text-[12px] font-medium text-[#1D9E75]">
                  After
                </span>

                <p className="text-[13px] leading-relaxed text-[#333]">
                  {bullet.improved}
                </p>
              </div>
            );
          })}
        </section>
      </article>
    )
  }
  return null;
};
