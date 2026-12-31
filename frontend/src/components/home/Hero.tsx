"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  CalendarClock,
  CalendarDays,
  BookOpen,
  PieChart,
  Compass,
  NotebookPen,
  Code2,
  ArrowUpRight,
  GraduationCap,
  Award,
  ListChecks,
  Medal,
  ShieldCheck,
  Sun,
  PanelLeft,
} from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import Image from "next/image";
/* ------------------------------------------------------------------ */
/* Types & static data                                                 */
/* ------------------------------------------------------------------ */

type PreviewTab = "dashboard" | "timetable" | "courses" | "analytics";

type SidebarItem = {
  label: string;
  Icon: React.ComponentType<{ size?: number }>;
  tab?: PreviewTab; // items without a tab are decorative (not clickable)
};

// Mirrors the real app sidebar order
const SIDEBAR_ITEMS: SidebarItem[] = [
  { label: "Dashboard", Icon: LayoutDashboard, tab: "dashboard" },
  { label: "Timetable", Icon: CalendarClock, tab: "timetable" },
  { label: "Courses", Icon: BookOpen, tab: "courses" },
  { label: "Analytics", Icon: PieChart, tab: "analytics" },
  { label: "Planner", Icon: Compass },
  { label: "Details", Icon: ListChecks },
  { label: "Calendar", Icon: CalendarDays },
  { label: "Minors", Icon: Medal },
];

const TAB_ITEMS = SIDEBAR_ITEMS.filter((i) => i.tab) as (SidebarItem & {
  tab: PreviewTab;
})[];

const ORBIT_BADGES = [
  { Icon: LayoutDashboard, className: "left-[8%] top-[24%]" },
  { Icon: Code2, className: "right-[8%] top-[22%]" },
  { Icon: CalendarClock, className: "left-[16%] top-[44%]" },
  { Icon: GraduationCap, className: "right-[15%] top-[43%]" },
  { Icon: NotebookPen, className: "left-[5%] top-[64%]" },
  { Icon: PieChart, className: "right-[5%] top-[62%]" },
];

const STAT_CARDS = [
  { label: "Current CPI", value: "8.94", sub: "Cumulative performance", Icon: Award },
  { label: "Credits Earned", value: "62", sub: "of 169 total credits", Icon: GraduationCap },
  { label: "Core Completed", value: "4", sub: "9 core remaining", Icon: BookOpen },
  { label: "Productivity", value: "18/21", sub: "3 deadlines this week", Icon: NotebookPen },
];

const SLOTS = [
  { code: "CS 301", name: "Operating Systems", slot: "Mon / Wed · 08:30 AM", room: "AB 1/101" },
  { code: "ES 332", name: "Machine Learning", slot: "Tue / Thu · 10:00 AM", room: "AB 7/202" },
  { code: "HS 214", name: "Cognitive Psychology", slot: "Mon / Fri · 02:00 PM", room: "AB 6/104" },
  { code: "MA 202", name: "Probability & Stats", slot: "Wed / Fri · 11:30 AM", room: "AB 1/302" },
];

const COURSES = [
  { code: "CS 201", title: "Data Structures & Algorithms", cr: "4 cr", done: true },
  { code: "CS 202", title: "Discrete Mathematics", cr: "4 cr", done: true },
  { code: "CS 304", title: "Computer Networks", cr: "4 cr", done: false },
  { code: "CS 310", title: "Database Systems", cr: "4 cr", done: false },
];

const CPI_TREND = [
  { sem: "S1", cpi: 8.2 },
  { sem: "S2", cpi: 8.5 },
  { sem: "S3", cpi: 8.7 },
  { sem: "S4", cpi: 8.8 },
  { sem: "S5", cpi: 8.94 },
];

/* ------------------------------------------------------------------ */
/* Small building blocks                                               */
/* ------------------------------------------------------------------ */

/** Logo placeholder: swap the inner <span> for your real logo
 *  e.g. <Image src="/logo.svg" alt="SmartOS" width={28} height={28} /> */
const LogoMark = ({ size = 28 }: { size?: number }) => (
  <div
    style={{ width: size, height: size }}
    className="flex shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)]"
  >
    
    <Image src={"/iconimage.svg"} alt="logo" height={35} width={35}/>
  </div>
);

const BrandText = ({ className = "" }: { className?: string }) => (
  <span className={`font-bold tracking-tight text-[var(--text-primary)] ${className}`}>
    Smart<span className="text-[var(--gold-solid)]">OS</span>
  </span>
);

const Card = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div
    className={`rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/40 ${className}`}
  >
    {children}
  </div>
);

const GraduationRing = ({ percent }: { percent: number }) => {
  const r = 52;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative flex h-32 w-32 items-center justify-center sm:h-36 sm:w-36">
      <svg viewBox="0 0 120 120" className="absolute inset-0 -rotate-90">
        <circle
          cx="60"
          cy="60"
          r={r}
          fill="none"
          strokeWidth="6"
          className="stroke-[var(--border-subtle)]"
        />
        <circle
          cx="60"
          cy="60"
          r={r}
          fill="none"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - percent / 100)}
          className="stroke-[var(--gold-solid)]"
        />
      </svg>
      <span className="font-mono text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
        {percent}%
      </span>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Tab views                                                           */
/* ------------------------------------------------------------------ */

const DashboardView = () => (
  <div className="space-y-3 sm:space-y-4">
    {/* Welcome banner */}
    <Card className="relative overflow-hidden p-4 sm:p-5">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,var(--gold-soft),transparent_65%)] opacity-70" />
      <div className="relative flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <span className="inline-block rounded-full border border-[var(--gold-border)] bg-[var(--gold-soft)] px-2.5 py-0.5 text-[10px] font-semibold text-[var(--gold-solid)] sm:text-[11px]">
            Semester 6 · Computer Science
          </span>
          <h3 className="mt-2 text-lg font-bold leading-tight text-[var(--text-primary)] sm:text-2xl">
            Welcome back,{" "}
            <span className="gold-text font-serif font-normal italic">
              Elon Modi
            </span>
          </h3>
          <p className="mt-1 text-[11px] text-[var(--text-secondary)] sm:text-xs">
            Monitor your degree requirements, credits, and daily tasks.
          </p>
        </div>
        <span className="gold-btn inline-flex w-fit shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-[11px] font-semibold sm:text-xs">
          View Analytics
          <ArrowUpRight size={12} />
        </span>
      </div>
    </Card>

    {/* Stat cards */}
    <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
      {STAT_CARDS.map(({ label, value, sub, Icon }) => (
        <Card key={label} className="p-3 sm:p-4">
          <div className="flex items-start justify-between gap-2">
            <span className="text-[11px] text-[var(--text-secondary)] sm:text-xs">
              {label}
            </span>
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[var(--gold-border)] bg-[var(--gold-soft)] text-[var(--gold-solid)]">
              <Icon size={12} />
            </span>
          </div>
          <div className="mt-2 font-mono text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
            {value}
          </div>
          <div className="mt-0.5 truncate text-[10px] text-[var(--text-muted)] sm:text-[11px]">
            {sub}
          </div>
        </Card>
      ))}
    </div>

    {/* Progress row */}
    <div className="grid gap-2.5 sm:gap-3 lg:grid-cols-5">
      <Card className="p-4 lg:col-span-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Academic progress
            </p>
            <p className="mt-1 text-lg font-bold text-[var(--text-primary)] sm:text-xl">
              62 / 169 Credits
            </p>
          </div>
          <span className="rounded-full border border-[var(--gold-border)] bg-[var(--gold-soft)] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--gold-solid)] sm:text-[11px]">
            36.7% Completed
          </span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {[
            { l: "Core Credits", v: "15/44", gold: false },
            { l: "Credits Left", v: "107", gold: true },
            { l: "Core Courses Done", v: "4", gold: false },
            { l: "Core Courses Left", v: "9", gold: false },
          ].map((s) => (
            <div
              key={s.l}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/60 px-3 py-2.5"
            >
              <p className="text-[10px] text-[var(--text-secondary)] sm:text-[11px]">
                {s.l}
              </p>
              <p
                className={`mt-0.5 text-base font-bold sm:text-lg ${
                  s.gold ? "text-[var(--gold-solid)]" : "text-[var(--text-primary)]"
                }`}
              >
                {s.v}
              </p>
            </div>
          ))}
        </div>
      </Card>

      <Card className="hidden flex-col items-center justify-center p-4 text-center lg:col-span-2 lg:flex">
        <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">
          Graduation progress
        </p>
        <div className="mt-3">
          <GraduationRing percent={36.7} />
        </div>
        <p className="mt-3 text-xs font-semibold text-[var(--text-primary)]">
          62 / 169 Credits
        </p>
        <p className="text-[11px] text-[var(--text-muted)]">
          107 credits remaining to graduate
        </p>
      </Card>
    </div>
  </div>
);

const TimetableView = () => (
  <div className="space-y-3 sm:space-y-4">
    <div className="flex items-start justify-between gap-3">
      <div>
        <h3 className="text-base font-bold text-[var(--text-primary)] sm:text-lg">
          Weekly Slot Matrix
        </h3>
        <p className="text-[11px] text-[var(--text-muted)] sm:text-xs">
          Zero slot clashes · 20 credits selected
        </p>
      </div>
      <span className="shrink-0 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-500 sm:text-[11px]">
        Conflict-free
      </span>
    </div>
    <div className="grid gap-2.5 sm:grid-cols-2 sm:gap-3">
      {SLOTS.map((s) => (
        <Card key={s.code} className="p-3.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-bold text-[var(--gold-solid)]">
              {s.code}
            </span>
            <span className="text-[10px] text-[var(--text-muted)]">{s.room}</span>
          </div>
          <p className="mt-1.5 text-sm font-semibold text-[var(--text-primary)]">
            {s.name}
          </p>
          <p className="mt-0.5 text-[11px] text-[var(--text-secondary)]">{s.slot}</p>
        </Card>
      ))}
    </div>
  </div>
);

const CoursesView = () => (
  <div className="space-y-3 sm:space-y-4">
    <div>
      <h3 className="text-base font-bold text-[var(--text-primary)] sm:text-lg">
        Branch &amp; Basket Explorer
      </h3>
      <p className="text-[11px] text-[var(--text-muted)] sm:text-xs">
        Mandatory core, elective baskets, and institute norms
      </p>
    </div>
    <div className="space-y-2">
      {COURSES.map((c) => (
        <Card
          key={c.code}
          className="flex items-center justify-between gap-3 px-3.5 py-2.5"
        >
          <div className="flex min-w-0 items-center gap-3">
            <span className="shrink-0 font-mono text-xs font-semibold text-[var(--gold-solid)]">
              {c.code}
            </span>
            <span className="truncate text-xs font-medium text-[var(--text-primary)] sm:text-sm">
              {c.title}
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <span className="hidden font-mono text-[11px] text-[var(--text-muted)] sm:inline">
              {c.cr}
            </span>
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                c.done
                  ? "bg-emerald-500/10 text-emerald-500"
                  : "bg-[var(--gold-soft)] text-[var(--gold-solid)]"
              }`}
            >
              {c.done ? "Completed" : "Remaining"}
            </span>
          </div>
        </Card>
      ))}
    </div>
  </div>
);

const AnalyticsView = () => (
  <div className="space-y-3 sm:space-y-4">
    <div className="flex items-start justify-between gap-3">
      <div>
        <h3 className="text-base font-bold text-[var(--text-primary)] sm:text-lg">
          CPI Trend
        </h3>
        <p className="text-[11px] text-[var(--text-muted)] sm:text-xs">
          Semester-wise performance across your degree
        </p>
      </div>
      <span className="shrink-0 rounded-full border border-[var(--gold-border)] bg-[var(--gold-soft)] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--gold-solid)] sm:text-[11px]">
        +0.14 vs last sem
      </span>
    </div>
    <Card className="p-4">
      <div className="flex h-36 items-end gap-3 sm:h-44 sm:gap-5">
        {CPI_TREND.map((t) => (
          <div key={t.sem} className="flex flex-1 flex-col items-center gap-1.5">
            <span className="font-mono text-[10px] text-[var(--text-secondary)] sm:text-[11px]">
              {t.cpi}
            </span>
            <div
              className="gold-btn w-full max-w-[44px] rounded-t-md"
              style={{ height: `${((t.cpi - 7) / 3) * 100}%` }}
            />
            <span className="text-[10px] text-[var(--text-muted)]">{t.sem}</span>
          </div>
        ))}
      </div>
    </Card>
    <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
      {[
        { l: "Codeforces", v: "1542" },
        { l: "LeetCode", v: "340+" },
        { l: "GitHub", v: "28" },
      ].map((s) => (
        <Card key={s.l} className="p-3">
          <p className="text-[10px] text-[var(--text-muted)] sm:text-[11px]">{s.l}</p>
          <p className="mt-1 font-mono text-base font-bold text-[var(--text-primary)] sm:text-lg">
            {s.v}
          </p>
        </Card>
      ))}
    </div>
  </div>
);

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

const Hero = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<PreviewTab>("dashboard");

  const activeLabel =
    TAB_ITEMS.find((t) => t.tab === activeTab)?.label ?? "Dashboard";

  return (
    <section className="relative overflow-hidden bg-[var(--bg-canvas)] pt-14 pb-20 sm:pt-20 sm:pb-28">
      {/* Concentric rings, glow, orbit badges */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="hero-radial-glow absolute left-1/2 top-[22%] h-[540px] w-[820px] -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute left-1/2 top-[56%] h-[880px] w-[880px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--border-subtle)]/70" />
        <div className="absolute left-1/2 top-[56%] h-[1260px] w-[1260px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--border-subtle)]/45" />

        <div className="relative mx-auto hidden h-full max-w-6xl lg:block">
          {ORBIT_BADGES.map(({ Icon, className }, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.15 + idx * 0.06 }}
              className={`absolute ${className} flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 text-[var(--text-muted)] shadow-[var(--shadow-card)]`}
            >
              <Icon size={18} />
            </motion.div>
          ))}
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        {/* Hero copy */}
        <div className="mx-auto max-w-3xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="mt-6 text-4xl font-extrabold leading-[1.12] tracking-tight text-[var(--text-primary)] sm:text-5xl md:text-6xl"
          >
            Your Entire Degree
            <span className="mt-1 block font-serif text-3xl font-normal sm:text-5xl md:text-[3.5rem]">
              Managed with <span className="gold-text italic">SmartOS</span>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base"
          >
            SmartOS gives you a unified workspace for your academic journey —
            CPI &amp; credit tracking, conflict-free timetable generation, notes,
            coding stats, and AI planning in one system.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <Link
              href="/timetable"
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-all hover:border-[var(--gold-border)]"
            >
              Timetable Generator
            </Link>
            <Link
              href={user ? "/dashboard" : "/signup"}
              className="gold-btn inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
            >
              <span>{user ? "Open Dashboard" : "Get Started"}</span>
              <ArrowUpRight size={15} />
            </Link>
          </motion.div>
        </div>

        {/* ---------------- Dashboard preview ---------------- */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="relative mx-auto mt-14 max-w-5xl"
        >
          <div className="relative h-[540px] overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-[var(--shadow-floating)] sm:h-[560px]">
            <div className="flex h-full">
              {/* Sidebar (md+) */}
              <aside className="hidden w-[200px] shrink-0 flex-col border-r border-[var(--border-subtle)] bg-[var(--bg-sidebar)] md:flex lg:w-[216px]">
                <div className="flex h-12 items-center justify-between border-b border-[var(--border-subtle)] px-4">
                  <div className="flex items-center gap-2">
                    <LogoMark size={26} />
                    <BrandText className="text-sm" />
                  </div>
                  <PanelLeft size={14} className="text-[var(--text-muted)]" />
                </div>

                <div className="flex-1 overflow-hidden px-3 py-4">
                  <p className="px-2 pb-2 text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">
                    Workspace
                  </p>
                  <nav className="space-y-0.5">
                    {SIDEBAR_ITEMS.map(({ label, Icon, tab }) => {
                      const active = tab === activeTab;
                      const base =
                        "relative flex w-full items-center gap-2.5 rounded-xl border px-3 py-2 text-xs font-medium transition-colors";
                      if (!tab) {
                        return (
                          <div
                            key={label}
                            aria-hidden
                            className={`${base} cursor-default border-transparent text-[var(--text-secondary)]`}
                          >
                            <span className="text-[var(--text-muted)]">
                              <Icon size={15} />
                            </span>
                            {label}
                          </div>
                        );
                      }
                      return (
                        <button
                          key={label}
                          type="button"
                          onClick={() => setActiveTab(tab)}
                          aria-current={active ? "page" : undefined}
                          className={`${base} cursor-pointer text-left ${
                            active
                              ? "border-[var(--gold-border)] bg-[var(--bg-elevated)] text-[var(--text-primary)]"
                              : "border-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)]/60"
                          }`}
                        >
                          {active && (
                            <span className="absolute -left-3 top-1/2 h-4 w-[3px] -translate-y-1/2 rounded-r-full bg-[var(--gold-solid)]" />
                          )}
                          <span
                            className={
                              active
                                ? "text-[var(--gold-solid)]"
                                : "text-[var(--text-muted)]"
                            }
                          >
                            <Icon size={15} />
                          </span>
                          {label}
                        </button>
                      );
                    })}
                  </nav>
                </div>

                {/* User card */}
                <div className="border-t border-[var(--border-subtle)] p-3">
                  <div className="flex items-center gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/50 p-2">
                    {/* TODO: USER AVATAR / COLLEGE LOGO GOES HERE */}
                    <div className="h-8 w-8 shrink-0 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]" />
                    <div className="min-w-0">
                      <p className="truncate text-[11px] font-semibold text-[var(--text-primary)]">
                        Elon Modi
                      </p>
                      <p className="truncate text-[10px] text-[var(--gold-solid)]">
                        Sem 6 · Computer Science
                      </p>
                    </div>
                  </div>
                </div>
              </aside>

              {/* Main column */}
              <div className="flex min-w-0 flex-1 flex-col">
                {/* Top bar */}
                <header className="flex h-12 shrink-0 items-center justify-between gap-3 border-b border-[var(--border-subtle)] px-3 sm:px-5">
                  <div className="flex min-w-0 items-center gap-2">
                    {/* Logo + brand only on mobile (sidebar hidden) */}
                    <div className="flex items-center gap-2 md:hidden">
                      <LogoMark size={24} />
                      <BrandText className="text-sm" />
                    </div>
                    <span className="text-[var(--text-muted)] md:hidden">›</span>
                    <span className="truncate text-xs font-semibold text-[var(--text-primary)] sm:text-sm">
                      {activeLabel}
                    </span>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <span className="hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 text-[11px] text-[var(--text-secondary)] sm:inline-block">
                      AI Assistant
                    </span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]">
                      <Sun size={13} />
                    </span>
                    <span className="hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 text-[11px] font-medium text-[var(--text-primary)] sm:inline-block">
                      Elon Modi
                    </span>
                  </div>
                </header>

                {/* Mobile tab strip */}
                <div className="flex shrink-0 gap-1.5 overflow-x-auto border-b border-[var(--border-subtle)] px-3 py-2 md:hidden [scrollbar-width:none]">
                  {TAB_ITEMS.map(({ label, tab }) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveTab(tab)}
                      aria-current={activeTab === tab ? "page" : undefined}
                      className={`whitespace-nowrap rounded-lg border px-2.5 py-1 text-[11px] font-medium ${
                        activeTab === tab
                          ? "border-[var(--gold-border)] bg-[var(--gold-soft)] text-[var(--gold-solid)]"
                          : "border-transparent bg-[var(--bg-elevated)] text-[var(--text-secondary)]"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                {/* Body */}
                <main className="flex-1 overflow-hidden p-3 sm:p-5">
                  {activeTab === "dashboard" && <DashboardView />}
                  {activeTab === "timetable" && <TimetableView />}
                  {activeTab === "courses" && <CoursesView />}
                  {activeTab === "analytics" && <AnalyticsView />}
                </main>
              </div>
            </div>

            {/* Bottom fade */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[var(--bg-canvas)] to-transparent" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;