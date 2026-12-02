"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  CalendarClock,
  BookOpen,
  PieChart,
  Compass,
  NotebookPen,
  CalendarDays,
  Code2,
  Check,
  Sparkles,
  Award,
  ArrowUpRight,
} from "lucide-react";

const MODULES = [
  {
    Icon: LayoutDashboard,
    title: "Academic Dashboard",
    desc: "Live CPI, credits earned, and degree progress in one crisp view.",
    href: "/dashboard",
  },
  {
    Icon: CalendarClock,
    title: "Timetable Generator",
    desc: "Pick course slots, catch clashes automatically, and export PNG/PDF.",
    href: "/timetable",
  },
  {
    Icon: BookOpen,
    title: "Courses & Baskets",
    desc: "Browse every IITGN branch syllabus, core requirements, and electives.",
    href: "/courses",
  },
  {
    Icon: PieChart,
    title: "Semester Analytics",
    desc: "Paste results directly from your student portal to sync grades.",
    href: "/analytics",
  },
  {
    Icon: Compass,
    title: "Semester Planner",
    desc: "Explore 8-semester roadmaps and verified senior feedback.",
    href: "/planner",
  },
  {
    Icon: NotebookPen,
    title: "Notes & To-Dos",
    desc: "Cloud-synced color notes, priority tasks, and deadlines.",
    href: "/work",
  },
  {
    Icon: CalendarDays,
    title: "Academic Calendar",
    desc: "Interactive term calendar for registration, exams, and recesses.",
    href: "/calender",
  },
  {
    Icon: Code2,
    title: "Competitive Tracker",
    desc: "Track GitHub, Codeforces, LeetCode, and upcoming coding contests.",
    href: "/competitive",
  },
];

const Features = () => {
  return (
    <section
      id="features"
      className="relative bg-[var(--bg-canvas)] px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        {/* Bento Feature Grid Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl"
        >
          <h2 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Features That Power Your Semester
          </h2>
          <p className="mt-2.5 text-sm text-[var(--text-secondary)] sm:text-base">
            Everything you need in one place — from semester planning to
            real-time timetable collision checks.
          </p>
        </motion.div>

        {/* CodeHelp-Style 2x2 Asymmetric Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {/* Card 1 (1 col): Degree Progress */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="surface-card surface-card-hover relative overflow-hidden p-6 flex flex-col justify-between min-h-[260px]"
          >
            <div className="hero-radial-glow pointer-events-none absolute inset-0" />
            <div className="relative my-auto py-6">
              <div className="flex justify-between text-xs font-medium text-[var(--text-secondary)] mb-2.5">
                <span>Sem 1</span>
                <span className="font-mono text-[var(--gold-solid)]">
                  116 / 170 cr
                </span>
                <span>Sem 8</span>
              </div>
              <div className="h-3.5 w-full overflow-hidden rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-0.5">
                <div className="gold-btn h-full w-[68%] rounded-full" />
              </div>
            </div>

            <div className="relative">
              <h3 className="text-base font-bold text-[var(--text-primary)]">
                Personalized Degree Tracking
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                Track core, HSS, math, science, and minor requirements at your
                own pace.
              </p>
            </div>
          </motion.div>

          {/* Card 2 (2 cols): All-in-One Hub */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="surface-card surface-card-hover relative overflow-hidden p-6 lg:col-span-2 flex flex-col justify-between min-h-[260px]"
          >
            <div className="hero-radial-glow pointer-events-none absolute inset-0" />
            <div className="relative mb-6">
              <h3 className="text-base font-bold text-[var(--text-primary)]">
                All-in-One Academic Hub
              </h3>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                Import portal grades, manage tasks, and keep minor credits on
                track.
              </p>
            </div>

            <div className="relative mx-auto w-full max-w-md rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/80 p-4">
              <p className="mb-3 text-sm font-semibold text-[var(--text-primary)]">
                Semester Checklist
              </p>
              <div className="space-y-2">
                <div className="flex items-center gap-2.5 rounded-xl border border-[var(--gold-border)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-medium text-[var(--text-primary)]">
                  <span className="flex h-4 w-4 items-center justify-center rounded bg-[var(--gold-solid)] text-[var(--gold-contrast)]">
                    <Check size={11} strokeWidth={3} />
                  </span>
                  Import semester grades from portal
                </div>
                <div className="flex items-center gap-2.5 rounded-xl border border-transparent px-3 py-1.5 text-xs text-[var(--text-muted)]">
                  <span className="h-4 w-4 rounded border border-[var(--border-strong)]" />
                  Verify slot clashes before registration
                </div>
                <div className="flex items-center gap-2.5 rounded-xl border border-transparent px-3 py-1.5 text-xs text-[var(--text-muted)]">
                  <span className="h-4 w-4 rounded border border-[var(--border-strong)]" />
                  Sync minor &amp; elective credit counts
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 3 (2 cols): Timetable / Portal Parser */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="surface-card surface-card-hover relative overflow-hidden p-6 lg:col-span-2 flex flex-col justify-between min-h-[260px]"
          >
            <div className="hero-radial-glow pointer-events-none absolute inset-0" />
            <div className="relative rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/90 p-4 font-mono text-xs">
              <span className="gold-btn inline-flex items-center rounded-full px-3 py-1 text-[11px] font-semibold font-sans">
                timetable.config.ts
              </span>
              <div className="mt-4 space-y-1.5 text-[var(--text-secondary)]">
                <div>
                  <span className="text-[var(--text-muted)]">1.</span>{" "}
                  <span className="text-[var(--gold-solid)]">CS 301</span>{" "}
                  Operating Systems{" "}
                  <span className="text-[var(--text-muted)]">[A1, A2]</span>
                </div>
                <div>
                  <span className="text-[var(--text-muted)]">2.</span>{" "}
                  <span className="text-[var(--gold-solid)]">MA 202</span>{" "}
                  Probability &amp; Stats{" "}
                  <span className="text-[var(--text-muted)]">[E1, E2]</span>
                </div>
                <div className="text-emerald-500">
                  ✓ 0 slot conflicts detected · Ready to export PNG / PDF
                </div>
              </div>
            </div>

            <div className="relative mt-6">
              <h3 className="text-base font-bold text-[var(--text-primary)]">
                Instant Conflict Detection &amp; Export
              </h3>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                Select courses, detect overlapping slots in real time, and
                export clean timetables.
              </p>
            </div>
          </motion.div>

          {/* Card 4 (1 col): AI & Insights */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="surface-card surface-card-hover relative overflow-hidden p-6 flex flex-col justify-between min-h-[260px]"
          >
            <div className="hero-radial-glow pointer-events-none absolute inset-0" />
            <div className="relative mx-auto my-4 flex h-36 w-36 items-center justify-center">
              <div className="absolute inset-0 rounded-full border border-[var(--border-subtle)]" />
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--gold-border)] bg-[var(--gold-soft)] text-[var(--gold-solid)] shadow-[0_0_24px_var(--gold-glow)]">
                <Sparkles size={20} />
              </div>
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)]">
                <Award size={14} />
              </div>
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)]">
                <Code2 size={14} />
              </div>
            </div>

            <div className="relative">
              <h3 className="text-base font-bold text-[var(--text-primary)]">
                AI Academic Assistant
              </h3>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                Ask for elective suggestions, semester workload balance, or
                study plans.
              </p>
            </div>
          </motion.div>
        </div>

        {/* CodeHelp-Style "Core Modules" 2-col x 4-row Directory Grid */}
        <div className="mt-24">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                Everything Included
              </h2>
              <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                Every student tool — integrated cleanly into one coherent
                workspace.
              </p>
            </div>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 self-start rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--gold-border)] transition-colors"
            >
              Explore Workspace <ArrowUpRight size={14} />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-3.5 md:grid-cols-2">
            {MODULES.map(({ Icon, title, desc, href }) => (
              <Link
                key={title}
                href={href}
                className="surface-card surface-card-hover group flex items-start gap-4 p-5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] group-hover:border-[var(--gold-border)] group-hover:text-[var(--gold-solid)] transition-colors">
                  <Icon size={18} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-[var(--text-primary)]">
                      {title}
                    </h3>
                    <ArrowUpRight
                      size={14}
                      className="text-[var(--text-muted)] opacity-0 group-hover:opacity-100 group-hover:text-[var(--gold-solid)] transition-all"
                    />
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {desc}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
