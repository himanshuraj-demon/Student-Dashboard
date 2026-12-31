"use client";

import { useState, useMemo, useEffect } from "react";
import {
  CATALOGUE_OPTIONS,
  creditOf,
  formatCode,
  formatTermLabel,
  inferCourseKind,
} from "../../constants/gradRules";
import type { GradEngine } from "../../lib/gradPlanner/engine";
import type {
  CourseKind,
  GradPlanState,
  OnlinePlatform,
  PlannedCourseEntry,
} from "../../types/gradPlan";
import { X, Trash2, Search } from "lucide-react";

interface CourseModalProps {
  isOpen: boolean;
  plan: GradPlanState;
  engine: GradEngine;
  initialTerm: number;
  editingCourse: PlannedCourseEntry | null;
  onClose: () => void;
  onSave: (entry: Omit<PlannedCourseEntry, "id"> & { id?: string }) => void;
  onDelete: (id: string) => void;
}

export default function CourseModal({
  isOpen,
  plan,
  engine,
  initialTerm,
  editingCourse,
  onClose,
  onSave,
  onDelete,
}: CourseModalProps) {
  const [code, setCode] = useState("");
  const [title, setTitle] = useState("");
  const [cr, setCr] = useState(4);
  const [term, setTerm] = useState(initialTerm);
  const [basket, setBasket] = useState("oe");
  const [kind, setKind] = useState<CourseKind>("course");
  const [plat, setPlat] = useState<OnlinePlatform>("nptel");
  const [goal, setGoal] = useState("");
  const [isSlot, setIsSlot] = useState(false);
  const [okd, setOkd] = useState(false);
  const [grade, setGrade] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    if (editingCourse) {
      setCode(editingCourse.code);
      setTitle(editingCourse.title);
      setCr(editingCourse.cr);
      setTerm(editingCourse.term);
      setBasket(editingCourse.b);
      setKind(editingCourse.kind);
      setPlat(editingCourse.plat ?? "nptel");
      setGoal(editingCourse.goal ?? "");
      setIsSlot(editingCourse.ph === 1);
      setOkd(editingCourse.okd === 1);
      setGrade(editingCourse.grade ?? "");
    } else {
      setCode("");
      setTitle("");
      setCr(4);
      setTerm(initialTerm);
      setBasket("oe");
      setKind("course");
      setPlat("nptel");
      setGoal("");
      setIsSlot(false);
      setOkd(false);
      setGrade("");
    }
    setShowSuggestions(false);
  }, [isOpen, editingCourse, initialTerm]);

  const suggestions = useMemo(() => {
    const q = code.trim().toLowerCase();
    if (!q || q.length < 2) return CATALOGUE_OPTIONS.slice(0, 8);
    return CATALOGUE_OPTIONS.filter(
      (c) =>
        c.code.toLowerCase().includes(q) || c.title.toLowerCase().includes(q),
    ).slice(0, 8);
  }, [code]);

  if (!isOpen) return null;

  const pickSuggestion = (opt: (typeof CATALOGUE_OPTIONS)[number]) => {
    const nextCode = formatCode(opt.code);
    const nextKind = inferCourseKind(opt.code);
    setCode(nextCode);
    setTitle(opt.title);
    setCr(creditOf(opt.code, plan.cohort));
    setKind(nextKind);
    setIsSlot(false);
    setBasket(engine.suggestBasket({ code: opt.code, kind: nextKind }));
    setShowSuggestions(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalCode = code.trim() || "XX XXX";
    const finalTitle = title.trim() || finalCode;
    onSave({
      id: editingCourse?.id,
      ph: isSlot ? 1 : 0,
      code: finalCode,
      title: finalTitle,
      cr: Number(cr) || 0,
      term,
      b: basket,
      kind,
      plat: kind === "online" ? plat : undefined,
      goal: goal || undefined,
      okd: okd ? 1 : 0,
      grade: grade.trim() || undefined,
      fromDB: editingCourse?.fromDB,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="surface-card w-full max-w-lg max-h-[90dvh] overflow-y-auto p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
          <h2 className="text-base font-bold text-[var(--text-primary)]">
            {editingCourse ? "Edit Course" : "Add Course to Plan"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          {/* Code with autocomplete */}
          <div className="relative">
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1">
              Course Code / Search Catalogue
            </label>
            <div className="relative">
              <Search
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
              />
              <input
                value={code}
                onChange={(e) => {
                  setCode(e.target.value);
                  setShowSuggestions(true);
                }}
                onFocus={() => setShowSuggestions(true)}
                placeholder="e.g. ES 242, CS 330, IN 498"
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] pl-9 pr-3 py-2 text-xs font-mono font-semibold text-[var(--text-primary)] focus:border-[var(--gold-border)] focus:outline-none"
              />
            </div>
            {showSuggestions && suggestions.length > 0 && (
              <ul className="absolute z-20 mt-1 w-full max-h-48 overflow-y-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-xl divide-y divide-[var(--border-subtle)]">
                {suggestions.map((s) => (
                  <li key={s.code}>
                    <button
                      type="button"
                      onClick={() => pickSuggestion(s)}
                      className="w-full text-left px-3 py-2 text-xs hover:bg-[var(--bg-elevated)] flex items-center justify-between gap-2 cursor-pointer"
                    >
                      <div className="min-w-0 truncate">
                        <span className="font-mono font-bold text-[var(--gold-solid)]">
                          {formatCode(s.code)}
                        </span>{" "}
                        <span className="text-[var(--text-primary)]">{s.title}</span>
                      </div>
                      <span className="font-mono text-[10px] text-[var(--text-muted)] shrink-0">
                        {creditOf(s.code, plan.cohort)} cr
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1">
              Course Title
            </label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Operating Systems"
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-xs text-[var(--text-primary)] focus:border-[var(--gold-border)] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1">
                Credits
              </label>
              <input
                type="number"
                min={0}
                max={16}
                value={cr}
                onChange={(e) => setCr(Number(e.target.value))}
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-xs font-mono font-bold text-[var(--text-primary)] focus:border-[var(--gold-border)] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1">
                Term
              </label>
              <select
                value={term}
                onChange={(e) => setTerm(Number(e.target.value))}
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-2 text-xs text-[var(--text-primary)] focus:border-[var(--gold-border)] focus:outline-none cursor-pointer"
              >
                {plan.terms.map((t) => (
                  <option key={t} value={t}>
                    {formatTermLabel(t)}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1">
                Grade (opt)
              </label>
              <input
                value={grade}
                onChange={(e) => setGrade(e.target.value.toUpperCase())}
                placeholder="AA / AB / P"
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-xs font-mono font-bold text-[var(--text-primary)] focus:border-[var(--gold-border)] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1">
                Basket
              </label>
              <select
                value={basket}
                onChange={(e) => setBasket(e.target.value)}
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-2 text-xs text-[var(--text-primary)] focus:border-[var(--gold-border)] focus:outline-none cursor-pointer"
              >
                {engine.baskets.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1">
                Course Kind
              </label>
              <select
                value={kind}
                onChange={(e) => setKind(e.target.value as CourseKind)}
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-2 text-xs text-[var(--text-primary)] focus:border-[var(--gold-border)] focus:outline-none cursor-pointer"
              >
                <option value="course">Regular Course</option>
                <option value="project">Project (299/399/499)</option>
                <option value="online">Online Course</option>
                <option value="special">Special Topics</option>
                <option value="ext">External Exposure (IN 498)</option>
              </select>
            </div>
          </div>

          {kind === "online" && (
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1">
                Online Platform
              </label>
              <select
                value={plat}
                onChange={(e) => setPlat(e.target.value as OnlinePlatform)}
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-2 text-xs text-[var(--text-primary)] focus:border-[var(--gold-border)] focus:outline-none cursor-pointer"
              >
                <option value="nptel">Swayam-NPTEL</option>
                <option value="coursera">Coursera</option>
                <option value="edx">edX</option>
                <option value="other">Other</option>
              </select>
            </div>
          )}

          {plan.goals.length > 0 && (
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1">
                Count Towards Minor / Honours (Optional)
              </label>
              <select
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-2 text-xs text-[var(--text-primary)] focus:border-[var(--gold-border)] focus:outline-none cursor-pointer"
              >
                <option value="">None (Base degree only)</option>
                {plan.goals.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.label}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <label className="inline-flex items-center gap-2 text-xs text-[var(--text-secondary)] cursor-pointer">
              <input
                type="checkbox"
                checked={isSlot}
                onChange={(e) => setIsSlot(e.target.checked)}
                className="accent-[var(--gold-solid)]"
              />
              Mark as placeholder slot
            </label>
            <label className="inline-flex items-center gap-2 text-xs text-[var(--text-secondary)] cursor-pointer">
              <input
                type="checkbox"
                checked={okd}
                onChange={(e) => setOkd(e.target.checked)}
                className="accent-[var(--gold-solid)]"
              />
              Department / DOAA approved override
            </label>
          </div>

          <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
            {editingCourse ? (
              <button
                type="button"
                onClick={() => {
                  onDelete(editingCourse.id);
                  onClose();
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2 text-xs font-semibold text-rose-500 hover:bg-rose-500/15 cursor-pointer"
              >
                <Trash2 size={13} /> Delete
              </button>
            ) : (
              <div />
            )}

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="gold-btn rounded-xl px-4 py-2 text-xs font-semibold cursor-pointer"
              >
                {editingCourse ? "Save Changes" : "Add Course"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
