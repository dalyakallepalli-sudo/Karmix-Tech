interface ResumeGenerationInput {
  personalInfo: Record<string, unknown>;
  education: unknown[];
  experience: unknown[];
  projects: unknown[];
  skills: string[];
  achievements: string[];
  certificates: unknown[];
  languages: string[];
  targetRole?: string;
}

/**
 * Builds the prompt sent to Gemini for full resume generation.
 * Keeps prompt logic isolated from controllers/services per project convention.
 */
export const buildResumeGenerationPrompt = (input: ResumeGenerationInput): string => {
  return `You are an expert ATS Resume Writer with 15 years of experience helping candidates land interviews at top companies.

Generate a professional, ATS-friendly resume using the candidate data below.

REQUIREMENTS:
- ATS Friendly: use standard section headers, no tables/graphics dependency
- Write a compelling Professional Summary (2-4 sentences)
- Use powerful action verbs to start every bullet point
- Quantify achievements with numbers/metrics wherever plausible from the data given
- Naturally incorporate industry keywords relevant to: ${input.targetRole || "the candidate's field"}
- Keep content concise enough to fit one page
- Professional tone throughout, no first-person pronouns

CANDIDATE DATA:
${JSON.stringify(
  {
    personalInfo: input.personalInfo,
    education: input.education,
    experience: input.experience,
    projects: input.projects,
    skills: input.skills,
    achievements: input.achievements,
    certificates: input.certificates,
    languages: input.languages,
  },
  null,
  2
)}

Return ONLY valid JSON (no markdown fences, no commentary) matching exactly this shape:
{
  "summary": "string",
  "experience": [{ "company": "string", "role": "string", "startDate": "string", "endDate": "string", "bullets": ["string"] }],
  "projects": [{ "name": "string", "techStack": ["string"], "bullets": ["string"] }],
  "skills": ["string"],
  "achievements": ["string"],
  "education": [{ "institution": "string", "degree": "string", "fieldOfStudy": "string", "startDate": "string", "endDate": "string" }],
  "languages": ["string"],
  "certificates": [{ "name": "string", "issuer": "string", "date": "string" }]
}`;
};
