import { HTMLAttributes, ReactNode } from "react";

export const Card = ({ children, className = "", ...rest }: HTMLAttributes<HTMLDivElement> & { children: ReactNode }) => (
  <div
    className={`rounded-2xl bg-white p-6 shadow-card transition hover:shadow-cardHover dark:border dark:border-slate-800 dark:bg-slate-900 dark:shadow-none ${className}`}
    {...rest}
  >
    {children}
  </div>
);

export const Skeleton = ({ className = "" }: { className?: string }) => (
  <div className={`animate-pulse rounded-lg bg-slate-200 dark:bg-slate-800 ${className}`} />
);
