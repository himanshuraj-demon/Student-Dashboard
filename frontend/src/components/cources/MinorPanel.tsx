"use client";

import { useMemo } from "react";
import {
  MINORS,
  MINOR_COURSES,
  type Minor,
  type MinorCourse,
} from "../../../constants/minors";
import { FaCheckCircle, FaLock, FaUserPlus, FaUserMinus } from "react-icons/fa";
import {
  CheckCircle2,
  FolderKanban,
  Globe,
  Layers,
  AlertCircle,
} from "lucide-react";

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
    return (MINORS.find((m: Minor) => m.code === minorCode) ?? MINORS[0]) as Minor;
  }, [minorCode]);

  const courses = useMemo(() => {
    return MINOR_COURSES.filter((c: MinorCourse) => c.minorCode === minor.code);
  }, [minor.code]);

  const isActive = selectedMinor === minor.code;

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

  const hasRequirementsInfo = Boolean(
    minor.requirements?.length ||
      minor.projectRule ||
      minor.nptelRule ||
      minor.thematicAreas?.length,
  );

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
              {minor.ref && (
                <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[var(--text-secondary)]">
                  Ref: {minor.ref}
                </span>
              )}
              {minor.applicableFrom && (
                <span className="rounded-full border border-sky-500/25 bg-sky-500/10 px-2.5 py-0.5 text-[10px] font-semibold text-sky-400">
                  {minor.applicableFrom}
                </span>
              )}
              {isActive && (
                <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-500">
                  Active Minor
                </span>
              )}
            </div>
            <h2 className="mt-2 text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
              {minor.name}
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-[var(--text-secondary)]">
              {minor.summary ||
                `Requires completing ${minor.requiredCredits} additional credits of courses from this discipline.`}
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

      {/* Requirements & Eligibility Details */}
      {hasRequirementsInfo && (
        <div className="surface-card p-5 space-y-4">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--text-muted)]">
              Requirements &amp; Norms
            </h3>
            <span className="rounded-full border border-[var(--gold-border)] bg-[var(--gold-soft)] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--gold-solid)]">
              {minor.requiredCredits} additional credits
            </span>
          </div>

          {minor.requirements && minor.requirements.length > 0 && (
            <ul className="space-y-2">
              {minor.requirements.map((req, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2
                    size={15}
                    className="shrink-0 mt-0.5 text-[var(--gold-solid)]"
                  />
                  <span className="text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
                    {req}
                  </span>
                </li>
              ))}
            </ul>
          )}

          {minor.thematicAreas && minor.thematicAreas.length > 0 && (
            <div className="pt-1 space-y-2">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                <Layers size={12} className="text-[var(--gold-solid)]" />
                Thematic Areas (Choose ≥ 2)
              </div>
              <div className="flex flex-wrap gap-2">
                {minor.thematicAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 text-[11px] font-medium text-[var(--text-primary)]"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          )}

          {(minor.projectRule || minor.nptelRule) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
              {minor.projectRule && (
                <div className="rounded-xl border border-violet-500/20 bg-violet-500/8 p-3.5 flex items-start gap-2.5">
                  <FolderKanban
                    size={15}
                    className="shrink-0 mt-0.5 text-violet-400"
                  />
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-violet-400">
                      Project Course Rule
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {minor.projectRule}
                    </p>
                  </div>
                </div>
              )}

              {minor.nptelRule && (
                <div className="rounded-xl border border-sky-500/20 bg-sky-500/8 p-3.5 flex items-start gap-2.5">
                  <Globe size={15} className="shrink-0 mt-0.5 text-sky-400" />
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-sky-400">
                      Swayam-NPTEL / Online Rule
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {minor.nptelRule}
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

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
          <p className="text-[11px] text-[var(--text-muted)] flex items-center gap-1.5">
            <AlertCircle size={12} className="shrink-0" />
            Only courses beyond your base degree requirements (or up to 2
            qualifying open electives for AY 2022–23+) count towards the minor.
          </p>
        </div>
      )}

      {/* Syllabus List */}
      {minor.hasDetailedCourses ? (
        <section className="surface-card overflow-hidden">
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-5 py-3.5">
            <h3 className="flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
              <span className="h-2 w-2 rounded-full bg-[var(--gold-solid)]" />
              Approved Course Syllabus
            </h3>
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
                    key={`${c.minorCode}-${c.courseCode}`}
                    className={`flex items-center justify-between gap-3 rounded-xl border p-3.5 transition-all ${
                      isCompleted
                        ? "border-emerald-500/25 bg-emerald-500/8"
                        : "border-[var(--border-subtle)] bg-[var(--bg-elevated)]/50"
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-mono text-xs font-bold text-[var(--gold-solid)]">
                          {c.isTBD ? "TBD" : c.courseCode}
                        </span>
                        <span className="font-mono text-xs text-[var(--text-muted)]">
                          · {c.credits} Credits
                        </span>
                        {c.isMandatory && (
                          <span className="rounded border border-[var(--gold-border)] bg-[var(--gold-soft)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--gold-solid)]">
                            Mandatory
                          </span>
                        )}
                        {c.isTBD && (
                          <span className="rounded border border-amber-500/25 bg-amber-500/10 px-1.5 py-0.5 text-[10px] font-semibold text-amber-500">
                            To be floated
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
            Course Basket Not Published Yet
          </h3>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-md">
            The specific course list for <strong>{minor.name}</strong> has not
            been published in Advisory 63 (Version 1.11, Sept 2026). A total of{" "}
            <strong>{minor.requiredCredits} additional credits</strong> is
            required.
          </p>
        </div>
      )}
    </main>
  );
}
