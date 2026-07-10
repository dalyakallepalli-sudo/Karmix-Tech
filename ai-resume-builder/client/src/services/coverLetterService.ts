import { api } from "./api";
import { CoverLetter } from "../types";

export const coverLetterService = {
  list: () => api.get<{ coverLetters: CoverLetter[] }>("/cover-letter").then((r) => r.data.coverLetters),

  generate: (payload: {
    resumeId: string;
    company: string;
    jobTitle: string;
    hiringManager?: string;
    jobDescription: string;
    tone: "professional" | "formal" | "friendly";
  }) => api.post<{ coverLetter: CoverLetter }>("/cover-letter", payload).then((r) => r.data.coverLetter),

  remove: (id: string) => api.delete(`/cover-letter/${id}`),
};
