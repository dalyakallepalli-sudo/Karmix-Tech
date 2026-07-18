import { Moon, Sun, LogOut, FileText } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

export const Topbar = () => {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-3.5 dark:border-slate-800 dark:bg-slate-950">
      <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white lg:hidden">
        <FileText className="h-5 w-5 text-primary" /> ResumeAI
      </div>
      <div className="hidden text-sm text-slate-500 dark:text-slate-400 lg:block">
        Welcome back, <span className="font-semibold text-slate-800 dark:text-slate-200">{user?.fullName}</span>
      </div>
      <div className="flex items-center gap-3">
        <button
          onClick={toggleTheme}
          aria-label="Toggle dark mode"
          className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
        </button>
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary text-sm font-semibold text-white">
          {user?.fullName?.[0]?.toUpperCase() || "U"}
        </div>
        <button
          onClick={() => {
            logout();
            navigate("/login");
          }}
          aria-label="Log out"
          className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          <LogOut className="h-4 w-4" />
        </button>
      </div>
    </header>
  );
};
