"use client";

import { useMemo } from "react";
import {
  MINORS,
  MINOR_COURSES,
  type Minor,
  type MinorCourse,
} from "../../../constants/minors";
import { FaCheckCircle, FaLock, FaUserPlus, FaUserMinus } from "react-icons/fa";

interface MinorPanelProps {
  minorCode: string;
  yourCourses: string[] | null;
  selectedMinor: string | null;
  onSetMinor: (code: string) => void;
  onRemoveMinor: () => void;
}

export default function MinorPanel({
  minorCode,
  yourCourses,
  selectedMinor,
  onSetMinor,
  onRemoveMinor,
}: MinorPanelProps) {
  const minor = useMemo(() => {
    return MINORS.find((m: Minor) => m.code === minorCode) as Minor;
  }, [minorCode]);

  const courses = useMemo(() => {
    return MINOR_COURSES.filter((c: MinorCourse) => c.minorCode === minorCode);
  }, [minorCode]);

  const isActive = selectedMinor === minorCode;

  const completedCourses = useMemo(() => {
    if (!yourCourses) return [];
    return courses.filter((c: MinorCourse) =>
      yourCourses.includes(c.courseCode),
    );
  }, [courses, yourCourses]);

  const completedCredits = useMemo(() => {
    return completedCourses.reduce(
      (sum: number, c: MinorCourse) => sum + c.credits,
      0,
    );
  }, [completedCourses]);

  const progressPercent = useMemo(() => {
    return Math.min(
      100,
      Math.round((completedCredits / minor.requiredCredits) * 100),
    );
  }, [completedCredits, minor.requiredCredits]);

  return (
    <main className="flex-1 min-w-0 flex flex-col gap-4 pb-8">
      {/* Minor Header */}
      <div className="surface-card p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="rounded-full border border-[var(--gold-border)] bg-[var(--gold-soft)] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--gold-solid)]">
                Minor Code: {minor.code}
              </span>
              {isActive && (
                <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-500">
                  Active Minor
                </span>
              )}
            </div>
            <h1 className="mt-2 text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
              {minor.name}
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-[var(--text-secondary)]">
              Requires completing {minor.requiredCredits} credits of courses
              from this discipline.
            </p>
          </div>

          <div className="shrink-0">
            {isActive ? (
              <button
                type="button"
                onClick={onRemoveMinor}
                className="inline-flex items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-2 text-xs font-semibold text-rose-500 hover:bg-rose-500/15 transition-colors cursor-pointer"
              >
                <FaUserMinus size={14} />
                Remove Minor
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onSetMinor(minor.code)}
                className="gold-btn inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold cursor-pointer"
              >
                <FaUserPlus size={14} />
                Set as My Minor
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Progress Card */}
      {minor.hasDetailedCourses && (
        <div className="surface-card p-5 flex flex-col gap-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Curriculum Progress
            </span>
            <span className="font-mono font-bold text-[var(--gold-solid)]">
              {completedCredits} / {minor.requiredCredits} Credits (
              {progressPercent}%)
            </span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
            <div
              className="gold-btn h-full rounded-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      )}

      {/* Syllabus List */}
      {minor.hasDetailedCourses ? (
        <section className="surface-card overflow-hidden">
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-5 py-3.5">
            <h2 className="flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
              <span className="h-2 w-2 rounded-full bg-[var(--gold-solid)]" />
              Required Course Syllabus
            </h2>
            <span className="rounded-full bg-[var(--bg-elevated)] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--text-secondary)]">
              {courses.length} courses listed
            </span>
          </div>

          <div className="p-3 overflow-y-auto max-h-[60dvh]">
            <ul className="flex flex-col gap-2">
              {courses.map((c: MinorCourse) => {
                const isCompleted = yourCourses?.includes(c.courseCode);
                return (
                  <li
                    key={c.courseCode}
                    className={`flex items-center justify-between gap-3 rounded-xl border p-3.5 transition-all ${
                      isCompleted
                        ? "border-emerald-500/25 bg-emerald-500/8"
                        : "border-[var(--border-subtle)] bg-[var(--bg-elevated)]/50"
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-mono text-xs font-bold text-[var(--gold-solid)]">
                          {c.courseCode}
                        </span>
                        <span className="font-mono text-xs text-[var(--text-muted)]">
                          · {c.credits} Credits
                        </span>
                        {c.isMandatory && (
                          <span className="rounded border border-[var(--gold-border)] bg-[var(--gold-soft)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--gold-solid)]">
                            Mandatory
                          </span>
                        )}
                        {c.note && (
                          <span className="rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--text-secondary)]">
                            {c.note}
                          </span>
                        )}
                      </div>
                      <h4 className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                        {c.courseName}
                      </h4>
                    </div>

                    <div className="shrink-0">
                      {isCompleted ? (
                        <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500/15 px-2.5 py-1 text-xs font-semibold text-emerald-500">
                          <FaCheckCircle size={13} />
                          Completed
                        </span>
                      ) : (
                        <span className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs font-medium text-[var(--text-muted)]">
                          Pending
                        </span>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      ) : (
        <div className="surface-card p-10 text-center flex flex-col items-center justify-center gap-3">
          <FaLock size={34} className="text-[var(--text-muted)]" />
          <h3 className="text-base font-bold text-[var(--text-primary)]">
            Curriculum Under Review
          </h3>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-md">
            The detailed course plan for <strong>{minor.name}</strong> has not
            been published yet in the advisory document. A total of{" "}
            <strong>{minor.requiredCredits} credits</strong> is required.
          </p>
        </div>
      )}
    </main>
  );
}
