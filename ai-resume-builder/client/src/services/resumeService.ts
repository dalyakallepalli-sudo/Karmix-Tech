import { api } from "./api";
import { Resume, ATSAnalysis } from "../types";

export const resumeService = {
  list: (params?: { search?: string; page?: number; limit?: number }) =>
    api.get<{ resumes: Resume[]; total: number; pages: number }>("/resume", { params }).then((r) => r.data),

  get: (id: string) => api.get<{ resume: Resume }>(`/resume/${id}`).then((r) => r.data.resume),

  create: (payload: Partial<Resume>) => api.post<{ resume: Resume }>("/resume", payload).then((r) => r.data.resume),

  update: (id: string, payload: Partial<Resume>) =>
    api.put<{ resume: Resume }>(`/resume/${id}`, payload).then((r) => r.data.resume),

  remove: (id: string) => api.delete(`/resume/${id}`),

  generate: (payload: Record<string, unknown>) =>
    api.post<{ resume: Resume }>("/resume/generate", payload).then((r) => r.data.resume),

  optimize: (resumeId: string, jobDescription: string) =>
    api.post("/resume/optimize", { resumeId, jobDescription }).then((r) => r.data.optimization),

  analyze: (resumeText: string, jobDescription: string) =>
    api
      .post<{ analysis: ATSAnalysis }>("/resume/analyze", { resumeText, jobDescription })
      .then((r) => r.data.analysis),

  downloadPdf: async (id: string, filename: string) => {
    const res = await api.get(`/resume/${id}/export/pdf`, { responseType: "blob" });
    triggerBlobDownload(res.data, `${filename}.pdf`);
  },

  downloadDocx: async (id: string, filename: string) => {
    const res = await api.get(`/resume/${id}/export/docx`, { responseType: "blob" });
    triggerBlobDownload(res.data, `${filename}.docx`);
  },
};

function triggerBlobDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}