import { ResumeFileExperience } from "@/app/features/Resume/domain/models/ResumeFile.models";

export async function requestAnalysis(request: ResumeFileExperience)
{
  const response = await fetch("/api/analyze", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(request),
  });

  const data = await response.json();

  if (data.error) {
    const message = data.details ? `${data.error} — ${data.details}` : data.error;
    throw new Error(message);
  }

  return data;
}
