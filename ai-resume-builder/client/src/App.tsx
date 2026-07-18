import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { ThemeProvider } from "./context/ThemeContext";
import { ProtectedRoute } from "./layouts/ProtectedRoute";
import { DashboardLayout } from "./layouts/DashboardLayout";

import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/auth/LoginPage";
import RegisterPage from "./pages/auth/RegisterPage";
import ForgotPasswordPage from "./pages/auth/ForgotPasswordPage";
import ResetPasswordPage from "./pages/auth/ResetPasswordPage";
import DashboardHome from "./pages/dashboard/DashboardHome";
import ProfilePage from "./pages/dashboard/ProfilePage";
import ResumeBuilderPage from "./pages/resume/ResumeBuilderPage";
import CoverLetterBuilderPage from "./pages/coverletter/CoverLetterBuilderPage";
import ATSCheckerPage from "./pages/resume/ATSCheckerPage";
import ResumeOptimizerPage from "./pages/resume/ResumeOptimizerPage";
import HistoryPage from "./pages/resume/HistoryPage";
import TemplatesPage from "./pages/dashboard/TemplatesPage";
import SettingsPage from "./pages/dashboard/SettingsPage";
import AdminDashboardPage from "./pages/dashboard/AdminDashboardPage";
import NotFoundPage from "./pages/NotFoundPage";

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/reset-password" element={<ResetPasswordPage />} />

            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <DashboardLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<DashboardHome />} />
              <Route path="profile" element={<ProfilePage />} />
              <Route path="resume-builder" element={<ResumeBuilderPage />} />
              <Route path="cover-letter" element={<CoverLetterBuilderPage />} />
              <Route path="ats-checker" element={<ATSCheckerPage />} />
              <Route path="optimizer" element={<ResumeOptimizerPage />} />
              <Route path="history" element={<HistoryPage />} />
              <Route path="templates" element={<TemplatesPage />} />
              <Route path="settings" element={<SettingsPage />} />
              <Route path="admin" element={<AdminDashboardPage />} />
            </Route>

            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}
