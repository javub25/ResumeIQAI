import { BadgeProps } from "@/app/shared/models/shared.models";
import { SCORE_BADGE } from "@/app/shared/constants/shared.constants";

export function Badge({ children, type = "neutral" }: BadgeProps)
{
  return (
    <span
      className={`inline-block px-2.5 py-0.5 text-xs font-medium rounded-full ${SCORE_BADGE[type]}`}>
      {children}
    </span>
  );
}