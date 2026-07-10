interface ATSAnalysisInput {
  resumeText: string;
  jobDescription: string;
}

export const buildATSAnalysisPrompt = (input: ATSAnalysisInput): string => {
  return `You are an ATS (Applicant Tracking System) simulation engine and expert resume reviewer.

Analyze the resume against the job description below.

RESUME:
${input.resumeText}

JOB DESCRIPTION:
${input.jobDescription}

Evaluate:
- Keyword match rate between resume and job description
- Missing critical skills/keywords
- Formatting issues that could break ATS parsing
- Readability and grammar issues
- Resume length appropriateness
- Strength/weakness of action verbs used
- Presence of quantifiable achievements

Return ONLY valid JSON (no markdown fences) matching exactly this shape:
{
  "atsScore": 0,
  "keywordMatch": { "matched": ["string"], "missing": ["string"], "matchPercentage": 0 },
  "formattingIssues": ["string"],
  "readabilityNotes": ["string"],
  "grammarIssues": ["string"],
  "lengthFeedback": "string",
  "actionVerbFeedback": "string",
  "achievementsFeedback": "string",
  "strengths": ["string"],
  "weaknesses": ["string"],
  "suggestions": ["string"]
}`;
};
