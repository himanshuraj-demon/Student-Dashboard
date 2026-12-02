"use client";

import type { Course } from "../../../constants/types";
import { CourseRow } from "../../../constants/functions";

interface AllCoursesPanelProps {
  remainingMandatoryCourses: Course[];
  yourCourses: Course[];
  remainingMinorCourses?: Course[];
  minorName?: string | null;
}

export default function RemainingCourses({
  remainingMandatoryCourses,
  yourCourses,
  remainingMinorCourses,
  minorName,
}: AllCoursesPanelProps) {
  return (
    <main className="flex-1 min-w-0 flex flex-col gap-4">
      <div className="surface-card p-5 sm:p-6">
        <h1 className="text-xl font-bold text-[var(--text-primary)]">
          Remaining Degree Requirements
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-[var(--text-secondary)]">
          Track unfinished core courses, mandatory institute requirements, and
          active minor milestones needed to graduate.
        </p>
      </div>

      {/* Remaining Core */}
      <section className="surface-card overflow-hidden">
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-5 py-3.5">
          <h2 className="font-bold flex items-center gap-2 min-w-0 text-sm text-[var(--text-primary)]">
            <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0" />
            <span className="truncate">Remaining Branch Core Courses</span>
          </h2>
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="rounded-full border border-[var(--gold-border)] bg-[var(--gold-soft)] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--gold-solid)]">
              {yourCourses.length} courses
            </span>
            <span className="rounded-full bg-[var(--bg-elevated)] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--text-primary)]">
              {yourCourses.reduce((sum, c) => sum + c.credits, 0)} cr
            </span>
          </div>
        </div>
        <div className="p-3">
          <ul className="flex flex-col gap-1.5">
            {yourCourses.map((c, idx) => (
              <CourseRow key={`${c.code}-${idx}`} course={c} type="your" />
            ))}
          </ul>
        </div>
      </section>

      {/* Remaining Mandatory */}
      <section className="surface-card overflow-hidden">
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-5 py-3.5">
          <h2 className="font-bold flex items-center gap-2 min-w-0 text-sm text-[var(--text-primary)]">
            <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0" />
            <span className="truncate">
              Remaining Institute Mandatory Courses
            </span>
          </h2>
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="rounded-full border border-[var(--gold-border)] bg-[var(--gold-soft)] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--gold-solid)]">
              {remainingMandatoryCourses.length} courses
            </span>
            <span className="rounded-full bg-[var(--bg-elevated)] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--text-primary)]">
              {remainingMandatoryCourses.reduce((sum, c) => sum + c.credits, 0)}{" "}
              cr
            </span>
          </div>
        </div>
        <div className="p-3">
          <ul className="flex flex-col gap-1.5">
            {remainingMandatoryCourses.map((c, idx) => (
              <CourseRow key={`${c.code}-${idx}`} course={c} type="your" />
            ))}
          </ul>
        </div>
      </section>

      {/* Remaining Minor */}
      {minorName && remainingMinorCourses && (
        <section className="surface-card overflow-hidden">
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-5 py-3.5">
            <h2 className="font-bold flex items-center gap-2 min-w-0 text-sm text-[var(--text-primary)]">
              <span className="w-2 h-2 rounded-full bg-[var(--gold-solid)] shrink-0" />
              <span className="truncate">
                Remaining Minor Courses ({minorName})
              </span>
            </h2>
            <div className="flex items-center gap-1.5 shrink-0">
              <span className="rounded-full border border-[var(--gold-border)] bg-[var(--gold-soft)] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--gold-solid)]">
                {remainingMinorCourses.length} courses
              </span>
              <span className="rounded-full bg-[var(--bg-elevated)] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--text-primary)]">
                {remainingMinorCourses.reduce((sum, c) => sum + c.credits, 0)}{" "}
                cr
              </span>
            </div>
          </div>

          <div className="p-3">
            {remainingMinorCourses.length > 0 ? (
              <ul className="flex flex-col gap-1.5">
                {remainingMinorCourses.map((c, idx) => (
                  <CourseRow key={`${c.code}-${idx}`} course={c} type="your" />
                ))}
              </ul>
            ) : (
              <p className="py-6 text-center text-xs font-semibold text-emerald-500">
                Congratulations! You have completed all courses for this minor
                discipline.
              </p>
            )}
          </div>
        </section>
      )}
    </main>
  );
}
