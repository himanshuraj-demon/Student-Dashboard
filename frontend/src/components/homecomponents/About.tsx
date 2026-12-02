"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ChevronRight,
  Layers,
  CalendarClock,
  NotebookPen,
  Code2,
} from "lucide-react";

type ShowcaseTab = "degree" | "timetable" | "notes" | "coding";

const TABS: {
  id: ShowcaseTab;
  label: string;
  points: { title: string; desc: string; href: string }[];
  previewTitle: string;
  previewRows: { left: string; middle: string; right: string }[];
}[] = [
  {
    id: "degree",
    label: "Degree Tracking",
    points: [
      {
        title: "Credit Baskets Mapped",
        desc: "Automatically track Core, HSS, Science, Math, Open Electives, and Minor credits.",
        href: "/courses",
      },
      {
        title: "One-Click Portal Import",
        desc: "Paste your IITGN portal result table directly and parse every grade instantly.",
        href: "/analytics",
      },
      {
        title: "Remaining Courses View",
        desc: "See exactly which mandatory and core courses remain before graduation.",
        href: "/details",
      },
    ],
    previewTitle: "Degree Progress · CSE",
    previewRows: [
      { left: "Core Courses", middle: "14 / 16 completed", right: "87%" },
      { left: "HSS Basket", middle: "16 / 20 credits", right: "80%" },
      { left: "Math & Science", middle: "14 / 14 credits", right: "100%" },
      { left: "Minor Discipline", middle: "12 / 20 credits", right: "60%" },
    ],
  },
  {
    id: "timetable",
    label: "Timetable Builder",
    points: [
      {
        title: "Live Slot Matrix",
        desc: "Search institute courses and map lectures, labs, and tutorials across Mon–Fri.",
        href: "/timetable",
      },
      {
        title: "Clash Alerts",
        desc: "Overlapping slots are flagged immediately so you never register for conflicting courses.",
        href: "/timetable",
      },
      {
        title: "PNG & PDF Export",
        desc: "Expand to fullscreen and export a crisp schedule image or landscape PDF.",
        href: "/timetable",
      },
    ],
    previewTitle: "Generated Schedule",
    previewRows: [
      { left: "08:30 – 09:50", middle: "CS 301 · Operating Systems", right: "Slot A1" },
      { left: "10:00 – 11:20", middle: "MA 202 · Probability", right: "Slot C1" },
      { left: "14:00 – 15:20", middle: "ES 332 · Machine Learning", right: "Slot I1" },
      { left: "15:30 – 16:50", middle: "HS 214 · Psychology", right: "Slot K1" },
    ],
  },
  {
    id: "notes",
    label: "Notes & Tasks",
    points: [
      {
        title: "Themed Study Notes",
        desc: "Create, edit, and search clean color-coded notes synced to MongoDB.",
        href: "/work",
      },
      {
        title: "Priority Task Manager",
        desc: "Pin critical assignments, filter by category tag, and spot overdue deadlines.",
        href: "/work",
      },
      {
        title: "Integrated AI Assistant",
        desc: "Open the AI sidebar right beside your notes for quick explanations and planning.",
        href: "/work",
      },
    ],
    previewTitle: "Productivity Queue",
    previewRows: [
      { left: "Pinned", middle: "OS Lab 3 · Virtual Memory", right: "Coding" },
      { left: "Active", middle: "ML Paper Summary Notes", right: "Study" },
      { left: "Active", middle: "Register for Codeforces Div 2", right: "Coding" },
      { left: "Done", middle: "Submit HSS Essay Draft", right: "Study" },
    ],
  },
  {
    id: "coding",
    label: "Coding & Contests",
    points: [
      {
        title: "Unified Coding Profile",
        desc: "Pull live stats from GitHub, Codeforces, and LeetCode in one place.",
        href: "/competitive",
      },
      {
        title: "Upcoming Contests Feed",
        desc: "Never miss Codeforces, AtCoder, or CodeChef rounds with direct registration links.",
        href: "/competitive",
      },
      {
        title: "Academic Calendar Sync",
        desc: "Balance contest prep around mid-sem and end-sem examination windows.",
        href: "/calender",
      },
    ],
    previewTitle: "Competitive Snapshot",
    previewRows: [
      { left: "Codeforces", middle: "Rating 1542 · Max 1601", right: "Specialist" },
      { left: "LeetCode", middle: "Easy 140 · Med 160 · Hard 40", right: "340 Solved" },
      { left: "GitHub", middle: "Public Repositories", right: "28 Repos" },
      { left: "Next Battle", middle: "Codeforces Round #998", right: "Today 20:05" },
    ],
  },
];

const STATS = [
  { value: "12+", label: "Integrated Modules", Icon: Layers },
  { value: "8", label: "BTech Branches", Icon: CalendarClock },
  { value: "2", label: "White & Pure Dark", Icon: NotebookPen },
  { value: "100%", label: "Cookie-Secured Auth", Icon: Code2 },
];

const About = () => {
  const [activeTab, setActiveTab] = useState<ShowcaseTab>("degree");
  const current = TABS.find((t) => t.id === activeTab)!;

  return (
    <section
      id="about"
      className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        {/* CodeHelp-Style Interactive Tabbed Showcase */}
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            A Simpler Way to Plan Every Semester
          </h2>
          <p className="mt-2.5 text-sm text-[var(--text-secondary)] sm:text-base">
            Everything built around how IIT Gandhinagar students actually plan,
            track, and learn.
          </p>

          {/* Horizontal Tab Pills */}
          <div className="mt-8 flex flex-wrap gap-2">
            {TABS.map((tab) => {
              const isActive = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                    isActive
                      ? "border border-[var(--gold-border)] bg-[var(--bg-elevated)] text-[var(--text-primary)] shadow-xs"
                      : "border border-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)]/60 hover:text-[var(--text-primary)]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* 2-Column Tab Body */}
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              {current.points.map((pt) => (
                <div key={pt.title} className="space-y-1.5">
                  <div className="flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
                    <CheckCircle2
                      size={16}
                      className="text-[var(--gold-solid)] shrink-0"
                    />
                    <span>{pt.title}</span>
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)] pl-6">
                    {pt.desc}
                  </p>
                  <Link
                    href={pt.href}
                    className="inline-flex items-center gap-1 pl-6 text-xs font-semibold text-[var(--gold-solid)] hover:underline"
                  >
                    Learn more <ChevronRight size={13} />
                  </Link>
                </div>
              ))}
            </div>

            <div className="lg:col-span-7">
              <div className="surface-card relative overflow-hidden p-5 sm:p-6">
                <div className="hero-radial-glow pointer-events-none absolute inset-0" />
                <div className="relative flex items-center justify-between border-b border-[var(--border-subtle)] pb-3.5">
                  <span className="text-sm font-bold text-[var(--text-primary)]">
                    {current.previewTitle}
                  </span>
                  <span className="rounded-full border border-[var(--gold-border)] bg-[var(--gold-soft)] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--gold-solid)]">
                    SmartOS Live
                  </span>
                </div>

                <div className="relative mt-4 space-y-2.5">
                  {current.previewRows.map((row) => (
                    <div
                      key={row.left + row.middle}
                      className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/65 px-4 py-3 text-xs"
                    >
                      <span className="font-mono font-semibold text-[var(--gold-solid)] shrink-0">
                        {row.left}
                      </span>
                      <span className="truncate text-[var(--text-primary)] font-medium flex-1">
                        {row.middle}
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-[var(--text-secondary)] shrink-0">
                        {row.right}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column Stat Strip (CodeHelp Coding Family style) */}
        <div className="mt-24">
          <h3 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
            Built for Reliability &amp; Speed
          </h3>
          <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
            Next.js frontend backed by Node.js, Express, MongoDB, and
            cookie-secured sessions.
          </p>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STATS.map(({ value, label, Icon }) => (
              <div
                key={label}
                className="surface-card surface-card-hover flex items-center justify-between p-5"
              >
                <div>
                  <div className="font-mono text-2xl font-bold text-[var(--text-primary)]">
                    {value}
                  </div>
                  <div className="mt-1 text-xs font-medium text-[var(--text-secondary)]">
                    {label}
                  </div>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--gold-solid)]">
                  <Icon size={18} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
