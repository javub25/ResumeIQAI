
export class PromptServices
{
    public static system = `ATS resume evaluator. Output ONLY valid JSON. No extra text.`;

    public static job(profile: string, details: string): string 
    {
        const capitalizedProfileName = profile.toUpperCase();
        return `Profile: ${capitalizedProfileName} - ${details}`;
    }

    public static rules = `
      TASK:
        - Rewrite 3 weakest bullets with metrics.
        - List up to 10 ATS keywords.
        - Give 3 key improvements.

     CONSTRAINTS:
        - Max 250 words total.
        - Max 2 sentences/field.
        - no filler, no explanations
    `;

    public static output = `
        RETURN JSON EXACTLY:
        {
            score: number,
            atsLevel: "Junior|Mid-Senior|Senior",
            summary: string,
            bullet_improvements: [{ original: string, improved: string }],
            missing_keywords: string[],
            top_improvements: string[]
        }
    `;

    public static resume(resumeText: string): string 
    {
        const MAX_CHARS = 3500;
        return `RESUME:\n${resumeText.slice(0, MAX_CHARS)}
    }`;
  }
}
