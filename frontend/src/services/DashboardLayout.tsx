"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Nav from "./Nav";
import { ThemeToggle } from "../context/ThemeToggle";
import { useAuth } from "../hooks/useAuth";
import AiSidebar from "../components/helpers/AiSidebar";
import { Sparkles, ChevronRight, GraduationCap } from "lucide-react";
import Image from "next/image";
const AiDrawerContext = createContext<{
  isAiOpen: boolean;
  setAiOpen: React.Dispatch<React.SetStateAction<boolean>>;
} | null>(null);

export function useAiDrawer() {
  const ctx = useContext(AiDrawerContext);
  if (!ctx) {
    return { isAiOpen: false, setAiOpen: () => {} };
  }
  return ctx;
}

const ROUTE_TITLES: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/timetable": "Timetable Generator",
  "/courses": "Courses & Curriculum",
  "/analytics": "Academic Analytics",
  "/planner": "Semester Planner",
  "/details": "Academic Details",
  "/work": "Notes & Tasks",
  "/competitive": "Competitive Tracker",
  "/calender": "Academic Calendar",
  "/minors": "Minor Programs",
  "/profile": "Student Profile",
  "/admin": "Admin Management",
};

export default function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  const [isAiOpen, setAiOpen] = useState(false);
  const pathname = usePathname();
  const { user } = useAuth();

  const pageTitle =
    ROUTE_TITLES[pathname || ""] ||
    (pathname ? pathname.replace("/", "").toUpperCase() : "Workspace");

  return (
    <AiDrawerContext.Provider value={{ isAiOpen, setAiOpen }}>
      <div className="flex min-h-dvh w-full bg-[var(--bg-canvas)] text-[var(--text-primary)]">
        <Nav />

        <div className="flex flex-1 flex-col min-w-0 pb-16 md:pb-0">
          <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/85 px-4 backdrop-blur-xl md:px-6">
            <div className="flex items-center gap-2 min-w-0">
              <div className="flex justify-center items-center gap-1.5 text-xs sm:text-sm min-w-0">
                <Image src={"/iconimage.svg"} alt="logo" height={40} width={40}/>
                <span className="text-xl font-bold tracking-tight text-[var(--text-primary)] leading-none">
                  Smart<span className="gold-text">OS</span>
                </span>
                <ChevronRight
                  size={14}
                  className="hidden sm:inline text-[var(--text-muted)]"
                />
                <span className="hidden sm:inline font-semibold text-[var(--text-primary)] text-sm truncate">
                  {pageTitle}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              {user && (
                <button
                  type="button"
                  onClick={() => setAiOpen((prev) => !prev)}
                  className={`hidden sm:inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                    isAiOpen
                      ? "border-[var(--gold-border)] bg-[var(--gold-soft)] text-[var(--gold-solid)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--gold-border)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <span className="hidden sm:inline">AI Assistant</span>
                </button>
              )}

              <ThemeToggle compact />

              {user ? (
                <Link
                  href="/profile"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--gold-border)] transition-colors"
                >
                  <span className="max-w-28 truncate">{user.name}</span>
                </Link>
              ) : (
                <Link
                  href="/login"
                  className="gold-btn rounded-xl px-3.5 py-1.5 text-xs font-semibold"
                >
                  Log In
                </Link>
              )}
            </div>
          </header>

          {/* Main Workspace + Optional AI Drawer */}
          <div className="flex flex-1 min-w-0">
            <main className="flex-1 min-w-0">{children}</main>
            {isAiOpen && <AiSidebar setAiOpen={setAiOpen} />}
          </div>
        </div>
      </div>
    </AiDrawerContext.Provider>
  );
}
