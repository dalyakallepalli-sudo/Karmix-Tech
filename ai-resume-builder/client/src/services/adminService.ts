import { api } from "./api";
import { User } from "../types";

export interface AdminStats {
  totalUsers: number;
  totalResumes: number;
  totalCoverLetters: number;
  aiRequests24h: number;
}

export interface ActivityLogEntry {
  _id: string;
  user: { fullName: string; email: string } | null;
  action: string;
  meta?: Record<string, unknown>;
  createdAt: string;
}

export const adminService = {
  getStats: () => api.get<AdminStats>("/admin/stats").then((r) => r.data),

  listUsers: (params?: { search?: string; page?: number }) =>
    api.get<{ users: User[]; total: number; pages: number }>("/admin/users", { params }).then((r) => r.data),

  updateUserRole: (id: string, role: "user" | "admin") =>
    api.put<{ user: User }>(`/admin/users/${id}/role`, { role }).then((r) => r.data.user),

  deleteUser: (id: string) => api.delete(`/admin/users/${id}`),

  listActivity: (params?: { page?: number }) =>
    api.get<{ logs: ActivityLogEntry[]; total: number; pages: number }>("/admin/activity", { params }).then((r) => r.data),
};
