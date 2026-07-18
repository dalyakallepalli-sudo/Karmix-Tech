interface OptimizerInput {
  resumeContent: Record<string, unknown>;
  jobDescription: string;
}

export const buildResumeOptimizerPrompt = (input: OptimizerInput): string => {
  return `You are an expert resume optimization consultant.

Compare the candidate's current resume against the target job description and provide optimization recommendations.

CURRENT RESUME (JSON):
${JSON.stringify(input.resumeContent, null, 2)}

TARGET JOB DESCRIPTION:
${input.jobDescription}

Return ONLY valid JSON (no markdown fences) matching exactly this shape:
{
  "missingKeywords": ["string"],
  "improvedSummary": "string",
  "improvedBulletPoints": [{ "original": "string", "improved": "string" }],
  "recommendedSkills": ["string"],
  "recommendedCertifications": ["string"],
  "recommendedProjects": ["string"]
}`;
};
