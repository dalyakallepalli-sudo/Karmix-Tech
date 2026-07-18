import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  Mail,
  ScanSearch,
  Sparkles,
  History,
  Settings,
  User,
  FileStack,
} from "lucide-react";

const links = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/dashboard/profile", label: "Profile", icon: User },
  { to: "/dashboard/resume-builder", label: "Resume Builder", icon: FileText },
  { to: "/dashboard/cover-letter", label: "Cover Letter", icon: Mail },
  { to: "/dashboard/ats-checker", label: "ATS Checker", icon: ScanSearch },
  { to: "/dashboard/optimizer", label: "Resume Optimizer", icon: Sparkles },
  { to: "/dashboard/history", label: "History", icon: History },
  { to: "/dashboard/templates", label: "Templates", icon: FileStack },
  { to: "/dashboard/settings", label: "Settings", icon: Settings },
];

export const Sidebar = () => {
  return (
    <aside className="hidden w-64 shrink-0 border-r border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950 lg:block">
      <nav className="flex flex-col gap-1">
        {links.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                isActive
                  ? "bg-primary-50 text-primary dark:bg-primary/10"
                  : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              }`
            }
          >
            <Icon className="h-4 w-4" />
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};
