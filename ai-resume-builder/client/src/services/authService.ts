import { api } from "./api";
import { User } from "../types";

export interface AuthResponse {
  token: string;
  user: User;
}

export const authService = {
  register: (fullName: string, email: string, password: string) =>
    api.post<AuthResponse>("/auth/register", { fullName, email, password }).then((r) => r.data),

  login: (email: string, password: string) =>
    api.post<AuthResponse>("/auth/login", { email, password }).then((r) => r.data),

  me: () => api.get<{ user: User }>("/auth/me").then((r) => r.data.user),

  logout: () => api.post("/auth/logout"),

  forgotPassword: (email: string) => api.post<{ message: string }>("/auth/forgot-password", { email }).then((r) => r.data),

  resetPassword: (token: string, password: string) =>
    api.post<{ message: string }>("/auth/reset-password", { token, password }).then((r) => r.data),
};
