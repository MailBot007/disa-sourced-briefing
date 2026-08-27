import { HashScroll } from "@/components/hash-scroll";
import { Link, useRouterState } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", label: "Briefing" },
  { to: "/evidence", label: "Evidence" },
  { to: "/redface", label: "RedFace" },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <div className="flex min-h-dvh flex-col bg-stage text-paper">
      <header className="flex items-center justify-between gap-3 border-b border-paper/10 px-3 py-2 sm:px-5">
        <div className="min-w-0">
          <p className="truncate font-display text-[0.95rem] tracking-tight">
            DISA Sourced Briefing
          </p>
          <p className="hidden font-mono text-[0.62rem] tracking-[0.18em] text-fog uppercase sm:block">
            Chicago numbered references · independent
          </p>
        </div>
        <nav className="flex rounded-sm border border-paper/12 p-0.5">
          {NAV.map((item) => {
            const active =
              item.to === "/"
                ? pathname === "/"
                : pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "flex h-10 items-center px-3 text-sm",
                  active
                    ? "bg-paper text-ink"
                    : "text-fog hover:text-paper",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </header>
      <div className="min-h-0 flex-1">
        <HashScroll />
        {children}
      </div>
    </div>
  );
}
