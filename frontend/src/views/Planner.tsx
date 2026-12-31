"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { useTitle } from "../hooks/useTitle";
import { useGradPlan } from "../hooks/useGradPlan";
import {
  CURRICULUM_COHORTS,
  CURRICULUM_PLANS,
  type CurriculumCohortKey,
} from "../constants/semesterplan";
import {
  addCustomBasket,
  addGoal,
  addSemester,
  addSummer,
  deleteCourse,
  dropCustomBasket,
  dropGoal,
  dropTerm,
  moveCourse,
  saveCourse,
  setBasketTarget,
  touch,
} from "../lib/gradPlanner/actions";
import { downloadPlanFile, readPlanFile } from "../lib/gradPlanner/planFile";
import type { PlannedCourseEntry } from "../types/gradPlan";
import SemesterBoard from "../components/planner/SemesterBoard";
import BasketProgressPanel from "../components/planner/BasketProgressPanel";
import GoalTracker from "../components/planner/GoalTracker";
import AttentionList from "../components/planner/AttentionList";
import CourseModal from "../components/planner/CourseModal";
import {
  LayoutGrid,
  Layers,
  Award,
  ShieldCheck,
  RefreshCw,
  BookOpen,
  Undo2,
  Download,
  Upload,
  Copy,
  CheckCircle2,
  AlertTriangle,
  Plus,
  ExternalLink,
  RotateCcw,
} from "lucide-react";

type PlannerTab = "board" | "baskets" | "goals" | "checks";

export default function Planner() {
  useTitle("Graduation Planner");
  const {
    plan,
    engine,
    syncing,
    toast,
    showToast,
    canUndo,
    mutate,
    undo,
    replacePlan,
    syncCompletedFromDB,
    loadRoadmap,
    resetPlan,
  } = useGradPlan();

  const [tab, setTab] = useState<PlannerTab>("board");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTerm, setModalTerm] = useState(1);
  const [editingCourse, setEditingCourse] = useState<PlannedCourseEntry | null>(
    null,
  );
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  if (!plan || !engine) {
    return (
      <div className="flex min-h-[60dvh] items-center justify-center p-6 text-xs text-[var(--text-muted)]">
        Loading your graduation planner…
      </div>
    );
  }

  const availableBranches = Object.keys(CURRICULUM_PLANS[plan.cohort]);
  const blockers = engine.verdict.blockers;
  const warnings = engine.verdict.warnings;

  const openAddCourse = (term: number) => {
    setEditingCourse(null);
    setModalTerm(term);
    setModalOpen(true);
  };

  const openEditCourse = (course: PlannedCourseEntry) => {
    setEditingCourse(course);
    setModalTerm(course.term);
    setModalOpen(true);
  };

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(engine.asText());
      showToast("Copied graduation plan as text!");
    } catch {
      showToast("Failed to copy to clipboard.");
    }
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const imported = await readPlanFile(file);
      replacePlan(imported, `Imported "${imported.name}"`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Invalid plan file.");
    } finally {
      e.target.value = "";
    }
  };

  const handleCohortChange = (nextCohort: CurriculumCohortKey) => {
    const nextBranches = Object.keys(CURRICULUM_PLANS[nextCohort]);
    const nextBranch = nextBranches.includes(plan.branch)
      ? plan.branch
      : nextBranches[0];
    mutate((prev) =>
      touch({ ...prev, cohort: nextCohort, branch: nextBranch }),
    );
  };

  return (
    <div className="min-h-[calc(100dvh-4rem)] bg-[var(--bg-canvas)] p-4 sm:p-6">
      <div className="mx-auto max-w-[1440px] space-y-5">
        {/* Top Header Card */}
        <div className="surface-card p-5 space-y-4">
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
            <div className="space-y-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <input
                  value={plan.name}
                  onChange={(e) =>
                    mutate((prev) => touch({ ...prev, name: e.target.value }), false)
                  }
                  aria-label="Plan name"
                  className="bg-transparent text-xl sm:text-2xl font-bold text-[var(--text-primary)] focus:outline-none border-b border-transparent focus:border-[var(--gold-border)] max-w-md"
                />
                <span className="rounded-full border border-[var(--gold-border)] bg-[var(--gold-soft)] px-2.5 py-0.5 text-[10px] font-semibold text-[var(--gold-solid)]">
                  Saved Locally
                </span>
              </div>
              <p className="text-xs text-[var(--text-secondary)]">
                Interactive degree planner powered by Advisory 13 (Nov 2026) &amp;
                Advisory 63 (Sept 2026). Changes auto-save in your browser.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={syncCompletedFromDB}
                disabled={syncing}
                className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-500 hover:bg-emerald-500/15 disabled:opacity-60 cursor-pointer"
              >
                <RefreshCw size={13} className={syncing ? "animate-spin" : ""} />
                {syncing ? "Syncing…" : "Sync Completed (DB)"}
              </button>

              <button
                type="button"
                onClick={() => loadRoadmap(undefined, plan.cohort)}
                title="Reset plan and load official roadmap for your branch (defaults to CSE)"
                className="gold-btn inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold cursor-pointer"
              >
                <BookOpen size={13} /> Load Official Roadmap
              </button>

              <button
                type="button"
                onClick={() => {
                  if (
                    window.confirm(
                      "Reset your entire graduation plan and start fresh? (You can reload the official roadmap or re-sync DB courses anytime.)",
                    )
                  ) {
                    resetPlan();
                  }
                }}
                title="Reset planner"
                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-500 hover:bg-rose-500/15 cursor-pointer"
              >
                <RotateCcw size={13} /> Reset
              </button>

              <button
                type="button"
                onClick={() => openAddCourse(plan.cur <= 8 ? plan.cur : 1)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--gold-border)] bg-[var(--gold-soft)] px-3 py-2 text-xs font-semibold text-[var(--gold-solid)] hover:opacity-90 cursor-pointer"
              >
                <Plus size={13} /> Add Course
              </button>

              <button
                type="button"
                onClick={undo}
                disabled={!canUndo}
                title="Undo last change"
                className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-2 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] disabled:opacity-40 cursor-pointer"
              >
                <Undo2 size={13} />
              </button>

              <button
                type="button"
                onClick={() => downloadPlanFile(plan)}
                title="Export .gradplan.json"
                className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-2 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <Download size={13} />
              </button>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                title="Import .gradplan.json"
                className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-2 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <Upload size={13} />
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept=".json"
                className="hidden"
                onChange={handleImportFile}
              />

              <button
                type="button"
                onClick={handleCopyText}
                title="Copy plan as text"
                className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-2 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <Copy size={13} />
              </button>

              <Link
                href="/curriculum"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-xs font-semibold text-[var(--text-secondary)] hover:border-[var(--gold-border)] hover:text-[var(--text-primary)]"
              >
                <ExternalLink size={12} /> Official Table
              </Link>
            </div>
          </div>

          {/* Cohort / Branch / Current Sem Selectors */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-[var(--border-subtle)] pt-4">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] mb-1">
                Admission Year
              </label>
              <select
                value={plan.cohort}
                onChange={(e) =>
                  handleCohortChange(e.target.value as CurriculumCohortKey)
                }
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] focus:border-[var(--gold-border)] focus:outline-none cursor-pointer"
              >
                {CURRICULUM_COHORTS.map((c) => (
                  <option key={c.key} value={c.key}>
                    {c.label} ({c.annexure})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] mb-1">
                Branch
              </label>
              <select
                value={plan.branch}
                onChange={(e) =>
                  mutate((prev) => touch({ ...prev, branch: e.target.value }))
                }
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] focus:border-[var(--gold-border)] focus:outline-none cursor-pointer"
              >
                {availableBranches.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] mb-1">
                Current Active Semester
              </label>
              <select
                value={plan.cur}
                onChange={(e) =>
                  mutate((prev) =>
                    touch({ ...prev, cur: Number(e.target.value) }),
                  )
                }
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] focus:border-[var(--gold-border)] focus:outline-none cursor-pointer"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((s) => (
                  <option key={s} value={s}>
                    Semester {s}
                  </option>
                ))}
                <option value={99}>All Finished</option>
              </select>
            </div>
          </div>

          {/* KPI Strip + Verdict */}
          <div className="grid grid-cols-2 md:grid-cols-6 gap-2.5 border-t border-[var(--border-subtle)] pt-4">
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 px-3.5 py-2.5">
              <div className="text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                Completed
              </div>
              <div className="font-mono text-lg font-bold text-emerald-500">
                {engine.totals.done} cr
              </div>
            </div>
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 px-3.5 py-2.5">
              <div className="text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                Active Sem
              </div>
              <div className="font-mono text-lg font-bold text-[var(--gold-solid)]">
                {engine.totals.current} cr
              </div>
            </div>
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 px-3.5 py-2.5">
              <div className="text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                Planned
              </div>
              <div className="font-mono text-lg font-bold text-sky-400">
                {engine.totals.planned + engine.totals.slotCredits} cr
              </div>
            </div>
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 px-3.5 py-2.5">
              <div className="text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                Base Target
              </div>
              <div className="font-mono text-lg font-bold text-[var(--text-primary)]">
                {engine.totals.target} cr
              </div>
            </div>
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 px-3.5 py-2.5">
              <div className="text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                Extra / Minor
              </div>
              <div className="font-mono text-lg font-bold text-violet-400">
                {engine.totals.extra} cr
              </div>
            </div>
            <div
              className={`rounded-xl border px-3.5 py-2.5 flex flex-col justify-center ${
                engine.verdict.ready
                  ? "border-emerald-500/25 bg-emerald-500/10"
                  : blockers > 0
                    ? "border-rose-500/25 bg-rose-500/10"
                    : "border-amber-500/25 bg-amber-500/10"
              }`}
            >
              <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--text-primary)]">
                {engine.verdict.ready ? (
                  <CheckCircle2 size={14} className="text-emerald-500 shrink-0" />
                ) : (
                  <AlertTriangle
                    size={14}
                    className={
                      blockers > 0
                        ? "text-rose-500 shrink-0"
                        : "text-amber-500 shrink-0"
                    }
                  />
                )}
                <span className="truncate">{engine.verdict.headline}</span>
              </div>
              <div className="mt-0.5 text-[10px] text-[var(--text-secondary)] truncate">
                {blockers} block · {warnings} warn
              </div>
            </div>
          </div>
        </div>

        {/* Workspace Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { id: "board", label: "Semester Board", icon: LayoutGrid },
              { id: "baskets", label: "Credit Baskets", icon: Layers },
              {
                id: "goals",
                label: `Minors & Honours (${plan.goals.length})`,
                icon: Award,
              },
              {
                id: "checks",
                label: `Checks (${blockers + warnings})`,
                icon: ShieldCheck,
              },
            ] as { id: PlannerTab; label: string; icon: typeof LayoutGrid }[]
          ).map(({ id, label, icon: Icon }) => {
            const active = tab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                  active
                    ? "gold-btn"
                    : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--gold-border)] hover:text-[var(--text-primary)]"
                }`}
              >
                <Icon size={14} /> {label}
              </button>
            );
          })}
        </div>

        {/* Active Tab Content */}
        {tab === "board" && (
          <SemesterBoard
            plan={plan}
            engine={engine}
            onMoveCourse={(id, targetTerm) =>
              mutate((prev) => moveCourse(prev, id, targetTerm))
            }
            onEditCourse={openEditCourse}
            onAddCourse={openAddCourse}
            onAddSemester={() => mutate((prev) => addSemester(prev))}
            onAddSummer={(yr) => mutate((prev) => addSummer(prev, yr))}
            onDropTerm={(term) => mutate((prev) => dropTerm(prev, term))}
          />
        )}

        {tab === "baskets" && (
          <BasketProgressPanel
            engine={engine}
            onSetTarget={(id, target) =>
              mutate((prev) => setBasketTarget(prev, id, target))
            }
            onAddCustomBasket={(label, target) =>
              mutate((prev) => addCustomBasket(prev, label, target))
            }
            onDropCustomBasket={(id) =>
              mutate((prev) => dropCustomBasket(prev, id))
            }
            onEditCourse={openEditCourse}
          />
        )}

        {tab === "goals" && (
          <GoalTracker
            plan={plan}
            engine={engine}
            onAddGoal={(goal) => mutate((prev) => addGoal(prev, goal))}
            onDropGoal={(id) => mutate((prev) => dropGoal(prev, id))}
          />
        )}

        {tab === "checks" && (
          <AttentionList
            engine={engine}
            onJumpToBasket={() => setTab("baskets")}
          />
        )}
      </div>

      {/* Add / Edit Course Modal */}
      <CourseModal
        isOpen={modalOpen}
        plan={plan}
        engine={engine}
        initialTerm={modalTerm}
        editingCourse={editingCourse}
        onClose={() => setModalOpen(false)}
        onSave={(entry) => {
          mutate((prev) => saveCourse(prev, entry));
          showToast(entry.id ? "Updated course" : "Added course to plan");
        }}
        onDelete={(id) => {
          mutate((prev) => deleteCourse(prev, id));
          showToast("Removed course");
        }}
      />

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 rounded-xl border border-[var(--gold-border)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] shadow-2xl">
          {toast}
        </div>
      )}
    </div>
  );
}
