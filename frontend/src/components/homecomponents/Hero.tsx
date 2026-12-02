"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  CalendarClock,
  BookOpen,
  PieChart,
  Compass,
  NotebookPen,
  Code2,
  Sparkles,
  Search,
  Bell,
  ArrowUpRight,
  GraduationCap,
} from "lucide-react";
import { useAuth } from "../../hooks/useAuth";

type PreviewTab = "dashboard" | "timetable" | "courses" | "competitive";

const PREVIEW_SIDEBAR: {
  id: PreviewTab;
  label: string;
  Icon: React.ComponentType<{ size?: number }>;
}[] = [
  { id: "dashboard", label: "Dashboard", Icon: LayoutDashboard },
  { id: "timetable", label: "Timetable", Icon: CalendarClock },
  { id: "courses", label: "Courses", Icon: BookOpen },
  { id: "competitive", label: "Competitive", Icon: Code2 },
];

const ORBIT_BADGES = [
  { Icon: LayoutDashboard, className: "left-[8%] top-[24%]" },
  { Icon: Code2, className: "right-[8%] top-[22%]" },
  { Icon: CalendarClock, className: "left-[16%] top-[44%]" },
  { Icon: GraduationCap, className: "right-[15%] top-[43%]" },
  { Icon: NotebookPen, className: "left-[5%] top-[64%]" },
  { Icon: PieChart, className: "right-[5%] top-[62%]" },
];

const Hero = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<PreviewTab>("dashboard");

  return (
    <section className="relative overflow-hidden bg-[var(--bg-canvas)] pt-14 pb-20 sm:pt-20 sm:pb-28">
      {/* Subtle Concentric Orbital Rings & Ambient Golden Glow (CodeHelp aesthetic) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="hero-radial-glow absolute left-1/2 top-[22%] h-[540px] w-[820px] -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute left-1/2 top-[56%] h-[880px] w-[880px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--border-subtle)]/70" />
        <div className="absolute left-1/2 top-[56%] h-[1260px] w-[1260px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--border-subtle)]/45" />

        {/* Subtle Floating Orbital Icon Badges */}
        <div className="mx-auto hidden max-w-6xl lg:block relative h-full">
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
        {/* Centered Editorial Hero Copy */}
        <div className="mx-auto max-w-3xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="mt-6 text-4xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl md:text-6xl leading-[1.12]"
          >
            Your Entire Degree
            <span className="mt-1 block font-serif font-normal text-3xl sm:text-5xl md:text-[3.5rem]">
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

        {/* CodeHelp-Style Embedded Interactive Dashboard Preview */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="relative mx-auto mt-14 max-w-5xl"
        >
          <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-[var(--shadow-floating)]">
            <div className="grid grid-cols-1 md:grid-cols-12 min-h-[360px]">
              {/* Preview Left Mini Sidebar */}
              <div className="hidden md:flex md:col-span-3 flex-col border-r border-[var(--border-subtle)] bg-[var(--bg-sidebar)] p-4">
                <div className="flex items-center gap-2 px-2 pb-4">
                  
                  <span className="text-base font-bold text-[var(--text-primary)]">
                    SmartOS
                  </span>
                </div>

                <div className="space-y-1">
                  {PREVIEW_SIDEBAR.map(({ id, label, Icon }) => {
                    const active = activeTab === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setActiveTab(id)}
                        className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium transition-all cursor-pointer ${
                          active
                            ? "bg-[var(--bg-elevated)] text-[var(--text-primary)] border border-[var(--gold-border)]"
                            : "text-[var(--text-secondary)] border border-transparent hover:bg-[var(--bg-elevated)]/60"
                        }`}
                      >
                        <span
                          className={
                            active
                              ? "text-[var(--gold-solid)]"
                              : "text-[var(--text-muted)]"
                          }
                        >
                          <Icon size={15} />
                        </span>
                        <span>{label}</span>
                      </button>
                    );
                  })}
                  <div className="flex items-center gap-2.5 px-3 py-2 text-xs text-[var(--text-muted)]">
                    <Compass size={15} />
                    <span>Semester Planner</span>
                  </div>
                  <div className="flex items-center gap-2.5 px-3 py-2 text-xs text-[var(--text-muted)]">
                    <NotebookPen size={15} />
                    <span>Notes &amp; To-Dos</span>
                  </div>
                </div>
              </div>

              {/* Preview Main Frame */}
              <div className="md:col-span-9 flex flex-col bg-[var(--bg-surface)] p-4 sm:p-6">
                {/* Preview Top Utility Row */}
                <div className="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-3.5">
                  <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                    <LayoutDashboard size={13} />
                    <span>Dashboard</span>
                    <span>›</span>
                    <span className="font-semibold text-[var(--text-primary)] capitalize">
                      {activeTab}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="hidden sm:flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 text-[11px] text-[var(--text-muted)]">
                      <Search size={12} />
                      <span>Search courses, slots…</span>
                    </div>
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-muted)]">
                      <Bell size={12} />
                    </div>
                    
                  </div>
                </div>

                {/* Preview Mobile Tabs */}
                <div className="mt-3 flex gap-1.5 overflow-x-auto md:hidden">
                  {PREVIEW_SIDEBAR.map(({ id, label }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setActiveTab(id)}
                      className={`rounded-lg px-2.5 py-1 text-[11px] font-medium whitespace-nowrap ${
                        activeTab === id
                          ? "bg-[var(--gold-soft)] text-[var(--gold-solid)] border border-[var(--gold-border)]"
                          : "bg-[var(--bg-elevated)] text-[var(--text-secondary)]"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                {/* Preview Body */}
                <div className="mt-5 flex-1">
                  {activeTab === "dashboard" && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-base font-bold text-[var(--text-primary)]">
                            Academic Overview
                          </h3>
                          <p className="text-xs text-[var(--text-muted)]">
                            BTech · Computer Science &amp; Engineering · Sem 6
                          </p>
                        </div>
                        <span className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 text-[11px] font-medium text-[var(--text-secondary)]">
                          68% Degree Done
                        </span>
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                        {[
                          {
                            label: "Current CPI",
                            value: "8.94",
                            sub: "+0.14 vs last sem",
                          },
                          {
                            label: "Credits Earned",
                            value: "116 / 170",
                            sub: "54 credits remaining",
                          },
                          {
                            label: "Tasks Completed",
                            value: "18 / 21",
                            sub: "3 deadlines this week",
                          },
                        ].map((card) => (
                          <div
                            key={card.label}
                            className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-4"
                          >
                            <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                              <span>{card.label}</span>
                              <ArrowUpRight
                                size={12}
                                className="text-[var(--gold-solid)]"
                              />
                            </div>
                            <div className="mt-2 font-mono text-2xl font-bold text-[var(--text-primary)]">
                              {card.value}
                            </div>
                            <div className="mt-1 text-[11px] text-[var(--gold-solid)]">
                              {card.sub}
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/40 p-4">
                        <div className="flex items-center justify-between text-xs font-medium">
                          <span className="text-[var(--text-secondary)]">
                            Degree Basket Progress
                          </span>
                          <span className="font-mono text-[var(--gold-solid)]">
                            68.2%
                          </span>
                        </div>
                        <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[var(--border-subtle)]">
                          <div className="gold-btn h-full w-[68%] rounded-full" />
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === "timetable" && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-base font-bold text-[var(--text-primary)]">
                            Weekly Slot Matrix
                          </h3>
                          <p className="text-xs text-[var(--text-muted)]">
                            Zero slot clashes · 20 credits selected
                          </p>
                        </div>
                        <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-500">
                          Conflict-Free
                        </span>
                      </div>
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {[
                          {
                            code: "CS 301",
                            name: "Operating Systems",
                            slot: "Mon / Wed · 08:30 AM",
                            room: "AB 1/101",
                          },
                          {
                            code: "ES 332",
                            name: "Machine Learning",
                            slot: "Tue / Thu · 10:00 AM",
                            room: "AB 7/202",
                          },
                          {
                            code: "HS 214",
                            name: "Cognitive Psychology",
                            slot: "Mon / Fri · 02:00 PM",
                            room: "AB 6/104",
                          },
                          {
                            code: "MA 202",
                            name: "Probability & Stats",
                            slot: "Wed / Fri · 11:30 AM",
                            room: "AB 1/302",
                          },
                        ].map((item) => (
                          <div
                            key={item.code}
                            className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-3"
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-mono text-xs font-bold text-[var(--gold-solid)]">
                                {item.code}
                              </span>
                              <span className="text-[10px] text-[var(--text-muted)]">
                                {item.room}
                              </span>
                            </div>
                            <p className="mt-1 text-xs font-semibold text-[var(--text-primary)]">
                              {item.name}
                            </p>
                            <p className="mt-0.5 text-[11px] text-[var(--text-secondary)]">
                              {item.slot}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTab === "courses" && (
                    <div className="space-y-3">
                      <div>
                        <h3 className="text-base font-bold text-[var(--text-primary)]">
                          Branch &amp; Basket Explorer
                        </h3>
                        <p className="text-xs text-[var(--text-muted)]">
                          Mandatory core, elective baskets, and institute norms
                        </p>
                      </div>
                      <div className="space-y-2">
                        {[
                          {
                            code: "CS 201",
                            title: "Data Structures & Algorithms",
                            cr: "4 cr",
                            status: "Completed",
                          },
                          {
                            code: "CS 202",
                            title: "Discrete Mathematics",
                            cr: "4 cr",
                            status: "Completed",
                          },
                          {
                            code: "CS 304",
                            title: "Computer Networks",
                            cr: "4 cr",
                            status: "Remaining",
                          },
                        ].map((c) => (
                          <div
                            key={c.code}
                            className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/50 px-3.5 py-2.5"
                          >
                            <div className="flex items-center gap-3">
                              <span className="font-mono text-xs font-semibold text-[var(--gold-solid)]">
                                {c.code}
                              </span>
                              <span className="text-xs font-medium text-[var(--text-primary)]">
                                {c.title}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-[11px] text-[var(--text-muted)]">
                                {c.cr}
                              </span>
                              <span
                                className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                                  c.status === "Completed"
                                    ? "bg-emerald-500/10 text-emerald-500"
                                    : "bg-[var(--gold-soft)] text-[var(--gold-solid)]"
                                }`}
                              >
                                {c.status}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTab === "competitive" && (
                    <div className="space-y-3">
                      <div>
                        <h3 className="text-base font-bold text-[var(--text-primary)]">
                          Coding Profiles &amp; Contests
                        </h3>
                        <p className="text-xs text-[var(--text-muted)]">
                          Synced GitHub, Codeforces &amp; LeetCode metrics
                        </p>
                      </div>
                      <div className="grid grid-cols-3 gap-3">
                        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-3.5">
                          <span className="text-[11px] text-[var(--text-muted)]">
                            Codeforces
                          </span>
                          <div className="mt-1 font-mono text-xl font-bold text-[var(--gold-solid)]">
                            1542
                          </div>
                          <span className="text-[11px] text-[var(--text-secondary)]">
                            Specialist
                          </span>
                        </div>
                        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-3.5">
                          <span className="text-[11px] text-[var(--text-muted)]">
                            LeetCode
                          </span>
                          <div className="mt-1 font-mono text-xl font-bold text-[var(--text-primary)]">
                            340+
                          </div>
                          <span className="text-[11px] text-[var(--text-secondary)]">
                            Problems Solved
                          </span>
                        </div>
                        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-3.5">
                          <span className="text-[11px] text-[var(--text-muted)]">
                            GitHub
                          </span>
                          <div className="mt-1 font-mono text-xl font-bold text-[var(--text-primary)]">
                            28
                          </div>
                          <span className="text-[11px] text-[var(--text-secondary)]">
                            Repositories
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Bottom Canvas Fade Mask (matching CodeHelp's dashboard fade) */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[var(--bg-canvas)] to-transparent" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
