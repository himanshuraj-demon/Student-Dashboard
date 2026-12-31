"use client";

import { useState } from "react";
import { formatTermLabel } from "../../constants/gradRules";
import type { GradEngine } from "../../lib/gradPlanner/engine";
import type {
  BasketColorGroup,
  GradPlanState,
  PlannedCourseEntry,
} from "../../types/gradPlan";
import {
  Plus,
  GripVertical,
  AlertTriangle,
  CheckCircle2,
  Sun,
  Trash2,
} from "lucide-react";

const GROUP_STYLES: Record<BasketColorGroup, string> = {
  humanities: "border-l-rose-400 bg-rose-500/5",
  science: "border-l-teal-400 bg-teal-500/5",
  engineering: "border-l-cyan-400 bg-cyan-500/5",
  core: "border-l-sky-500 bg-sky-500/5",
  elective: "border-l-[var(--gold-solid)] bg-[var(--gold-soft)]/50",
  open: "border-l-amber-500 bg-amber-500/5",
  extra: "border-l-violet-400 bg-violet-500/5",
};

interface SemesterBoardProps {
  plan: GradPlanState;
  engine: GradEngine;
  onMoveCourse: (courseId: string, targetTerm: number) => void;
  onEditCourse: (course: PlannedCourseEntry) => void;
  onAddCourse: (term: number) => void;
  onAddSemester: () => void;
  onAddSummer: (afterYear: number) => void;
  onDropTerm: (term: number) => void;
}

export default function SemesterBoard({
  plan,
  engine,
  onMoveCourse,
  onEditCourse,
  onAddCourse,
  onAddSemester,
  onAddSummer,
  onDropTerm,
}: SemesterBoardProps) {
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [dragOverTerm, setDragOverTerm] = useState<number | null>(null);

  const handleDrop = (term: number) => {
    if (draggingId) {
      onMoveCourse(draggingId, term);
    }
    setDraggingId(null);
    setDragOverTerm(null);
  };

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-[var(--text-secondary)]">
          Drag and drop courses between semesters or summer terms to balance
          your credit load. Click any course to edit.
        </p>
        <div className="flex flex-wrap items-center gap-2">
          {[1, 2, 3, 4].map((yr) => {
            const summerTerm = yr * 2 + 0.5;
            if (plan.terms.includes(summerTerm)) return null;
            return (
              <button
                key={yr}
                type="button"
                onClick={() => onAddSummer(yr)}
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-[11px] font-medium text-[var(--text-secondary)] hover:border-[var(--gold-border)] hover:text-[var(--text-primary)] cursor-pointer transition-colors"
              >
                <Sun size={12} className="text-amber-400" /> + Summer {yr}
              </button>
            );
          })}
          {plan.terms.filter((t) => Number.isInteger(t)).length < 12 && (
            <button
              type="button"
              onClick={onAddSemester}
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--gold-border)] bg-[var(--gold-soft)] px-3 py-1.5 text-[11px] font-semibold text-[var(--gold-solid)] hover:opacity-90 cursor-pointer transition-opacity"
            >
              <Plus size={12} /> Add Semester
            </button>
          )}
        </div>
      </div>

      {/* Semester Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {plan.terms.map((term) => {
          const courses = engine.termCourses(term);
          const credits = engine.termCredits(term);
          const isSummer = !Number.isInteger(term);
          const isDone = term < plan.cur;
          const isCurrent = term === plan.cur;
          const isOver = isSummer ? credits > 10 : credits > 32;
          const isHeavy = !isSummer && credits > 28 && credits <= 32;
          const canDrop = courses.length === 0 && (isSummer || term > 8);
          const isDragTarget = dragOverTerm === term;

          return (
            <section
              key={term}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOverTerm(term);
              }}
              onDragLeave={() => {
                if (dragOverTerm === term) setDragOverTerm(null);
              }}
              onDrop={(e) => {
                e.preventDefault();
                handleDrop(term);
              }}
              className={`surface-card flex flex-col overflow-hidden transition-all min-h-[220px] ${
                isDragTarget
                  ? "ring-2 ring-[var(--gold-solid)] bg-[var(--gold-soft)]/20"
                  : ""
              } ${isCurrent ? "border-[var(--gold-border)]" : ""}`}
            >
              {/* Term Header */}
              <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70 px-3.5 py-2.5">
                <div className="flex items-center gap-2 min-w-0">
                  {isSummer && <Sun size={13} className="text-amber-400 shrink-0" />}
                  <h3 className="text-xs font-bold text-[var(--text-primary)] truncate">
                    {formatTermLabel(term)}
                  </h3>
                  {isDone && (
                    <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-500/15 px-1.5 py-0.5 text-[9px] font-semibold text-emerald-500">
                      <CheckCircle2 size={9} /> Done
                    </span>
                  )}
                  {isCurrent && (
                    <span className="rounded-full bg-[var(--gold-soft)] px-1.5 py-0.5 text-[9px] font-semibold text-[var(--gold-solid)]">
                      Active
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[10px] font-bold ${
                      isOver
                        ? "bg-rose-500/15 text-rose-500"
                        : isHeavy
                          ? "bg-amber-500/15 text-amber-500"
                          : "bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-subtle)]"
                    }`}
                  >
                    {(isOver || isHeavy) && <AlertTriangle size={10} />}
                    {credits} cr
                  </span>
                  {canDrop && (
                    <button
                      type="button"
                      onClick={() => onDropTerm(term)}
                      title="Remove empty term"
                      className="rounded p-1 text-[var(--text-muted)] hover:bg-rose-500/10 hover:text-rose-500 cursor-pointer"
                    >
                      <Trash2 size={12} />
                    </button>
                  )}
                </div>
              </div>

              {/* Course List */}
              <div className="flex-1 p-2.5 space-y-2">
                {courses.length === 0 ? (
                  <div className="flex h-24 items-center justify-center rounded-xl border border-dashed border-[var(--border-subtle)] text-[11px] text-[var(--text-muted)]">
                    Drop courses here
                  </div>
                ) : (
                  courses.map((c) => {
                    const basket = engine.basketMap[c.b];
                    const groupStyle =
                      GROUP_STYLES[basket?.group ?? "extra"] ?? GROUP_STYLES.extra;
                    const isPlaceholder = c.ph === 1;
                    return (
                      <div
                        key={c.id}
                        draggable
                        onDragStart={() => setDraggingId(c.id)}
                        onDragEnd={() => {
                          setDraggingId(null);
                          setDragOverTerm(null);
                        }}
                        onClick={() => onEditCourse(c)}
                        className={`group flex items-start gap-2 rounded-xl border border-[var(--border-subtle)] border-l-[3px] p-2.5 cursor-pointer transition-all hover:border-[var(--gold-border)] ${
                          isPlaceholder
                            ? "border-dashed opacity-80 bg-[var(--bg-elevated)]/40 border-l-[var(--text-muted)]"
                            : groupStyle
                        } ${draggingId === c.id ? "opacity-40 scale-95" : ""}`}
                      >
                        <GripVertical
                          size={13}
                          className="mt-0.5 shrink-0 text-[var(--text-muted)] opacity-50 group-hover:opacity-100 cursor-grab"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-1.5">
                            <span className="font-mono text-[11px] font-bold text-[var(--text-primary)] truncate">
                              {c.code}
                            </span>
                            <div className="flex items-center gap-1 shrink-0">
                              {c.grade && (
                                <span className="rounded bg-emerald-500/15 px-1.5 py-0.2 font-mono text-[9px] font-bold text-emerald-500">
                                  {c.grade}
                                </span>
                              )}
                              <span className="font-mono text-[10px] font-semibold text-[var(--text-muted)]">
                                {c.cr} cr
                              </span>
                            </div>
                          </div>
                          <p className="mt-0.5 text-[11px] leading-snug text-[var(--text-secondary)] line-clamp-2">
                            {c.title}
                          </p>
                          <div className="mt-1.5 flex flex-wrap items-center gap-1">
                            <span className="rounded bg-[var(--bg-surface)] px-1.5 py-0.5 text-[9px] font-semibold text-[var(--text-muted)] border border-[var(--border-subtle)]">
                              {basket?.short ?? c.b}
                            </span>
                            {c.goal && (
                              <span className="rounded bg-[var(--gold-soft)] px-1.5 py-0.5 text-[9px] font-semibold text-[var(--gold-solid)]">
                                {c.goal === "honours"
                                  ? "Hons"
                                  : c.goal.replace("minor:", "")}
                              </span>
                            )}
                            {c.kind === "online" && (
                              <span className="rounded bg-sky-500/15 px-1.5 py-0.5 text-[9px] font-semibold text-sky-400">
                                Online
                              </span>
                            )}
                            {c.kind === "ext" && (
                              <span className="rounded bg-purple-500/15 px-1.5 py-0.5 text-[9px] font-semibold text-purple-400">
                                IWS
                              </span>
                            )}
                            {isPlaceholder && (
                              <span className="rounded bg-amber-500/15 px-1.5 py-0.5 text-[9px] font-semibold text-amber-500">
                                Slot
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Add Course Footer */}
              <div className="border-t border-[var(--border-subtle)] p-2">
                <button
                  type="button"
                  onClick={() => onAddCourse(term)}
                  className="flex w-full items-center justify-center gap-1 rounded-lg py-1.5 text-[11px] font-semibold text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--gold-solid)] cursor-pointer transition-colors"
                >
                  <Plus size={12} /> Add course
                </button>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
