interface CoverLetterInput {
  resumeSummary: string;
  company: string;
  jobTitle: string;
  hiringManager?: string;
  jobDescription: string;
  tone: "professional" | "formal" | "friendly";
}

export const buildCoverLetterPrompt = (input: CoverLetterInput): string => {
  return `Write a personalized, compelling cover letter for the following job application.

CANDIDATE BACKGROUND (from resume):
${input.resumeSummary}

TARGET ROLE: ${input.jobTitle}
COMPANY: ${input.company}
HIRING MANAGER: ${input.hiringManager || "Hiring Manager"}
TONE: ${input.tone}

JOB DESCRIPTION:
${input.jobDescription}

INSTRUCTIONS:
- Mention relevant experience from the candidate background that matches the job description
- Align the letter's language with keywords found in the job description
- Use a ${input.tone} tone throughout
- Maximum 400 words
- Structure: greeting, opening hook, 1-2 body paragraphs connecting experience to the role, closing call-to-action, sign-off
- Do not invent facts not present in the candidate background

Return ONLY the cover letter text, no markdown formatting, no commentary.`;
};
