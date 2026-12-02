"use client";

import React from "react";
import Link from "next/link";
import { useAuth } from "../hooks/useAuth";
import { branches, instituteRequirements } from "../../constants/courses";
import {
  ArrowRight,
  Award,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  GraduationCap,
  NotebookPen,
  Sparkles,
} from "lucide-react";

function ProgressBar({
  label,
  completed,
  total,
}: {
  label: string;
  completed: number;
  total: number;
}) {
  const percentage = total > 0 ? Math.min(100, (completed / total) * 100) : 0;

  return (
    <div>
      <div className="flex justify-between text-xs mb-1.5">
        <span className="font-medium text-[var(--text-secondary)]">{label}</span>
        <span className="font-mono font-semibold text-[var(--text-primary)]">
          {completed} / {total}
        </span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
        <div
          className="gold-btn h-full rounded-full transition-all duration-500"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { user, yourCourses, todos, notes } = useAuth();

  const selectedBranch = user?.details?.branch || "Artificial Intelligence";
  const branchData =
    branches[selectedBranch as keyof typeof branches] ||
    Object.values(branches)[0];
  const completedSet = new Set(yourCourses || []);

  const completedCredits = user?.details?.creditsCompleted || 0;
  const totalCredits = branchData.totalCredits;
  const totalCoreCredits = branchData.coreCredits;

  const completedCoreCourses = branchData.disciplineCoreCourses.filter(
    (course) => completedSet.has(course.code),
  );
  const completedCoreCredits = completedCoreCourses.reduce(
    (sum, course) => sum + course.credits,
    0,
  );
  const remainingCoreCourses =
    branchData.disciplineCoreCourses.length - completedCoreCourses.length;

  const remainingCredits = Math.max(0, totalCredits - completedCredits);

  const graduationPercentageNum =
    totalCredits > 0
      ? Math.min(100, (completedCredits / totalCredits) * 100)
      : 0;
  const graduationPercentage = graduationPercentageNum.toFixed(1);
  const graduationDegrees = (graduationPercentageNum * 3.6).toFixed(1);

  const completedTodos = todos?.filter((todo) => todo.completed).length || 0;
  const totalTodos = todos?.length || 0;
  const pendingTodos = totalTodos - completedTodos;
  const totalNotes = notes?.length || 0;

  const mandatoryCourses = [
    ...instituteRequirements.hssBasket.mandatoryCourses,
    ...instituteRequirements.mathBasket.mandatoryCourses,
  ];
  const completedMandatoryCredits = mandatoryCourses
    .filter((course) => completedSet.has(course.code))
    .reduce((sum, course) => sum + course.credits, 0);
  const totalMandatoryCredits = mandatoryCourses.reduce(
    (sum, course) => sum + course.credits,
    0,
  );

  const completedHSSCredits = instituteRequirements.hssBasket.mandatoryCourses
    .filter((course) => completedSet.has(course.code))
    .reduce((sum, course) => sum + course.credits, 0);
  const totalHSSCredits = instituteRequirements.hssBasket.totalCredits;

  const completedMathCredits =
    instituteRequirements.mathBasket.mandatoryCourses
      .filter((course) => completedSet.has(course.code))
      .reduce((sum, course) => sum + course.credits, 0);
  const totalMathCredits = instituteRequirements.mathBasket.totalCredits;

  const completedCoreElectiveCredits = branchData.disciplineElectiveBaskets
    .flatMap((basket) => basket.courses)
    .filter((course) => completedSet.has(course.code))
    .reduce((sum, course) => sum + course.credits, 0);
  const totalCoreElectiveCredits = branchData.electiveCredits;

  return (
    <div className="w-full min-h-[calc(100dvh-4rem)] bg-[var(--bg-canvas)] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-8xl space-y-6">
        {/* Welcome Banner */}
        <div className="surface-card relative overflow-hidden p-6 sm:p-8">
          <div className="hero-radial-glow pointer-events-none absolute inset-0" />
          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--gold-border)] bg-[var(--gold-soft)] px-3 py-1 text-[11px] font-semibold text-[var(--gold-solid)]">
                Semester {user?.details?.currentSemester || 1} ·{" "}
                {selectedBranch}
              </div>
              <h1 className="mt-3 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                Welcome back,{" "}
                <span className="font-serif italic font-normal gold-text">
                  {user?.name || "Student"}
                </span>
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-[var(--text-secondary)]">
                Monitor your degree requirements, credits, and daily tasks in
                one clean view.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href="/analytics"
                className="gold-btn inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold"
              >
                <span>View Analytics</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>

        {/* 4-Card Top KPI Strip */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            {
              label: "Current CPI",
              value: Number(user?.details?.cpi || 0).toFixed(2),
              sub: "Cumulative performance",
              Icon: Award,
            },
            {
              label: "Credits Earned",
              value: `${completedCredits}`,
              sub: `of ${totalCredits} total credits`,
              Icon: GraduationCap,
            },
            {
              label: "Core Completed",
              value: `${completedCoreCourses.length}`,
              sub: `${remainingCoreCourses} core remaining`,
              Icon: BookOpen,
            },
            {
              label: "Productivity",
              value: `${completedTodos}/${totalTodos}`,
              sub: `${totalNotes} saved notes`,
              Icon: NotebookPen,
            },
          ].map(({ label, value, sub, Icon }) => (
            <div key={label} className="surface-card surface-card-hover p-5">
              <div className="flex items-center justify-between text-xs font-medium text-[var(--text-muted)]">
                <span>{label}</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--gold-soft)] text-[var(--gold-solid)]">
                  <Icon size={14} />
                </span>
              </div>
              <div className="mt-3 font-mono text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                {value}
              </div>
              <p className="mt-1 text-[11px] text-[var(--text-secondary)]">
                {sub}
              </p>
            </div>
          ))}
        </div>

        {/* Middle Row: Academic Overview + Circular Graduation Donut */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="surface-card p-6 lg:col-span-2 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--text-muted)]">
                    Academic Progress
                  </p>
                  <h2 className="mt-1 text-2xl font-bold text-[var(--text-primary)]">
                    {completedCredits} / {totalCredits} Credits
                  </h2>
                </div>
                <span className="rounded-full border border-[var(--gold-border)] bg-[var(--gold-soft)] px-3 py-1 font-mono text-xs font-semibold text-[var(--gold-solid)]">
                  {graduationPercentage}% Completed
                </span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3.5">
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-4">
                <p className="text-xs text-[var(--text-secondary)]">
                  Core Credits
                </p>
                <p className="mt-1.5 font-mono text-xl font-bold text-[var(--text-primary)]">
                  {completedCoreCredits}/{totalCoreCredits}
                </p>
              </div>
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-4">
                <p className="text-xs text-[var(--text-secondary)]">
                  Credits Left
                </p>
                <p className="mt-1.5 font-mono text-xl font-bold text-[var(--gold-solid)]">
                  {remainingCredits}
                </p>
              </div>
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-4">
                <p className="text-xs text-[var(--text-secondary)]">
                  Core Courses Done
                </p>
                <p className="mt-1.5 font-mono text-xl font-bold text-[var(--text-primary)]">
                  {completedCoreCourses.length}
                </p>
              </div>
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-4">
                <p className="text-xs text-[var(--text-secondary)]">
                  Core Courses Left
                </p>
                <p className="mt-1.5 font-mono text-xl font-bold text-[var(--text-primary)]">
                  {remainingCoreCourses}
                </p>
              </div>
            </div>
          </div>

          {/* Graduation Donut */}
          <div className="surface-card flex flex-col items-center justify-center p-6 text-center">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-5">
              Graduation Progress
            </p>
            <div
              className="circular-progress mb-5"
              style={
                {
                  "--progress": `${graduationDegrees}deg`,
                } as React.CSSProperties
              }
            >
              <span className="circular-progress-text font-mono">
                {graduationPercentage}%
              </span>
            </div>
            <p className="text-sm font-semibold text-[var(--text-primary)]">
              {completedCredits} / {totalCredits} Credits
            </p>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              {remainingCredits === 0
                ? "Degree credit target reached"
                : `${remainingCredits} credits remaining to graduate`}
            </p>
          </div>
        </div>

        {/* Bottom Row: Productivity, Degree Requirements, Academic Summary */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Productivity Overview */}
          <div className="surface-card p-6">
            <div className="flex items-center justify-between mb-5">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--text-muted)]">
                Productivity Overview
              </p>
              <Link
                href="/work"
                className="text-xs font-semibold text-[var(--gold-solid)] hover:underline"
              >
                Open Work
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-3.5 mb-6">
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-3.5">
                <p className="text-xs text-[var(--text-muted)]">Notes</p>
                <p className="mt-1 font-mono text-2xl font-bold text-[var(--text-primary)]">
                  {totalNotes}
                </p>
              </div>
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-3.5">
                <p className="text-xs text-[var(--text-muted)]">Tasks</p>
                <p className="mt-1 font-mono text-2xl font-bold text-[var(--text-primary)]">
                  {totalTodos}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <ProgressBar
                label="Completed Tasks"
                completed={completedTodos}
                total={totalTodos}
              />
              <ProgressBar
                label="Pending Tasks"
                completed={pendingTodos}
                total={totalTodos}
              />
            </div>
          </div>

          {/* Degree Requirements */}
          <div className="surface-card p-6">
            <div className="flex items-center justify-between mb-5">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--text-muted)]">
                Degree Requirements
              </p>
              <Link
                href="/courses"
                className="text-xs font-semibold text-[var(--gold-solid)] hover:underline"
              >
                View All
              </Link>
            </div>
            <div className="space-y-4">
              <ProgressBar
                label="Mandatory"
                completed={completedMandatoryCredits}
                total={totalMandatoryCredits}
              />
              <ProgressBar
                label="Core"
                completed={completedCoreCredits}
                total={totalCoreCredits}
              />
              <ProgressBar
                label="HSS Basket"
                completed={completedHSSCredits}
                total={totalHSSCredits}
              />
              <ProgressBar
                label="Math Basket"
                completed={completedMathCredits}
                total={totalMathCredits}
              />
              <ProgressBar
                label="Core Electives"
                completed={completedCoreElectiveCredits}
                total={totalCoreElectiveCredits}
              />
            </div>
          </div>

          {/* Academic Summary */}
          <div className="surface-card p-6 flex flex-col justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-5">
                Academic Summary
              </p>
              <div className="space-y-3">
                {[
                  { label: "Total Required Credits", val: totalCredits },
                  { label: "Completed Credits", val: completedCredits },
                  { label: "Remaining Credits", val: remainingCredits },
                  {
                    label: "Current Semester",
                    val: user?.details?.currentSemester || "—",
                  },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/40 px-4 py-2.5 text-sm"
                  >
                    <span className="text-[var(--text-secondary)]">
                      {row.label}
                    </span>
                    <span className="font-mono font-bold text-[var(--text-primary)]">
                      {row.val}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 flex items-center gap-2 rounded-xl border border-[var(--gold-border)] bg-[var(--gold-soft)] px-3.5 py-2.5 text-xs text-[var(--text-primary)]">
              <CheckCircle2
                size={15}
                className="shrink-0 text-[var(--gold-solid)]"
              />
              <span>
                Import latest semester results in{" "}
                <Link
                  href="/analytics"
                  className="font-semibold text-[var(--gold-solid)] underline"
                >
                  Analytics
                </Link>{" "}
                to keep credits synced.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
