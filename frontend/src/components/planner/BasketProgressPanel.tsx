"use client";

import { useState } from "react";
import type { GradEngine } from "../../lib/gradPlanner/engine";
import { formatTermLabel } from "../../constants/gradRules";
import type { PlannedCourseEntry } from "../../types/gradPlan";
import { Plus, Trash2, CheckCircle2, ChevronDown, ChevronUp } from "lucide-react";

interface BasketProgressPanelProps {
  engine: GradEngine;
  onSetTarget: (basketId: string, target: number) => void;
  onAddCustomBasket: (label: string, target: number) => void;
  onDropCustomBasket: (basketId: string) => void;
  onEditCourse: (course: PlannedCourseEntry) => void;
}

export default function BasketProgressPanel({
  engine,
  onSetTarget,
  onAddCustomBasket,
  onDropCustomBasket,
  onEditCourse,
}: BasketProgressPanelProps) {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [newLabel, setNewLabel] = useState("");
  const [newTarget, setNewTarget] = useState(8);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLabel.trim()) return;
    onAddCustomBasket(newLabel.trim(), newTarget);
    setNewLabel("");
    setNewTarget(8);
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {engine.progress.map((p) => {
          const totalPlaced = p.done + p.current + p.planned + p.slotCredits;
          const denom = p.def.target > 0 ? p.def.target : Math.max(totalPlaced, 1);
          const donePct = Math.min(100, (p.done / denom) * 100);
          const curPct = Math.min(100 - donePct, (p.current / denom) * 100);
          const planPct = Math.min(
            100 - donePct - curPct,
            ((p.planned + p.slotCredits) / denom) * 100,
          );
          const isOpen = Boolean(expanded[p.def.id]);
          const met = p.def.target > 0 && p.need === 0;

          return (
            <div key={p.def.id} className="surface-card p-4 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-sm font-bold text-[var(--text-primary)] truncate">
                      {p.def.label}
                    </h3>
                    {met && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-500">
                        <CheckCircle2 size={10} /> Complete
                      </span>
                    )}
                    {p.def.isCustom && (
                      <span className="rounded-full bg-[var(--gold-soft)] px-2 py-0.5 text-[10px] font-semibold text-[var(--gold-solid)]">
                        Custom
                      </span>
                    )}
                  </div>
                  {p.def.hint && (
                    <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                      {p.def.hint}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {p.def.id !== "x" && (
                    <input
                      type="number"
                      min={0}
                      max={120}
                      value={p.def.target}
                      onChange={(e) =>
                        onSetTarget(p.def.id, Number(e.target.value) || 0)
                      }
                      title="Edit target credits"
                      className="w-14 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-1 text-center font-mono text-xs font-bold text-[var(--text-primary)] focus:border-[var(--gold-border)] focus:outline-none"
                    />
                  )}
                  <span className="font-mono text-xs font-bold text-[var(--gold-solid)]">
                    {totalPlaced}
                    {p.def.target > 0 ? ` / ${p.def.target}` : ""} cr
                  </span>
                  {p.def.isCustom && (
                    <button
                      type="button"
                      onClick={() => onDropCustomBasket(p.def.id)}
                      className="rounded p-1 text-[var(--text-muted)] hover:bg-rose-500/10 hover:text-rose-500 cursor-pointer"
                      title="Delete custom basket"
                    >
                      <Trash2 size={13} />
                    </button>
                  )}
                </div>
              </div>

              {/* Stacked Progress Bar */}
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] flex">
                <div
                  className="bg-emerald-500 h-full transition-all"
                  style={{ width: `${donePct}%` }}
                  title={`Done: ${p.done} cr`}
                />
                <div
                  className="bg-[var(--gold-solid)] h-full transition-all"
                  style={{ width: `${curPct}%` }}
                  title={`Current: ${p.current} cr`}
                />
                <div
                  className="bg-sky-500/70 h-full transition-all"
                  style={{ width: `${planPct}%` }}
                  title={`Planned: ${p.planned + p.slotCredits} cr`}
                />
              </div>

              <div className="flex items-center justify-between text-[11px]">
                <div className="flex items-center gap-3 text-[var(--text-muted)]">
                  <span>Done: {p.done}</span>
                  <span>Active: {p.current}</span>
                  <span>Planned: {p.planned + p.slotCredits}</span>
                  {p.need > 0 && (
                    <span className="font-semibold text-amber-500">
                      Need {p.need} cr
                    </span>
                  )}
                </div>

                {p.courses.length > 0 && (
                  <button
                    type="button"
                    onClick={() =>
                      setExpanded((prev) => ({
                        ...prev,
                        [p.def.id]: !prev[p.def.id],
                      }))
                    }
                    className="inline-flex items-center gap-1 font-semibold text-[var(--gold-solid)] hover:underline cursor-pointer"
                  >
                    {p.courses.length} course{p.courses.length > 1 ? "s" : ""}
                    {isOpen ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                  </button>
                )}
              </div>

              {isOpen && (
                <ul className="space-y-1.5 border-t border-[var(--border-subtle)] pt-3">
                  {p.courses.map((c) => (
                    <li
                      key={c.id}
                      onClick={() => onEditCourse(c)}
                      className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/50 px-3 py-2 text-xs hover:border-[var(--gold-border)] cursor-pointer"
                    >
                      <div className="min-w-0 truncate">
                        <span className="font-mono font-bold text-[var(--gold-solid)]">
                          {c.code}
                        </span>{" "}
                        <span className="text-[var(--text-primary)]">{c.title}</span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0 text-[10px] font-mono text-[var(--text-muted)]">
                        <span>{formatTermLabel(c.term)}</span>
                        <span className="font-bold text-[var(--text-primary)]">
                          {c.cr} cr
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>

      {/* Add Custom Basket */}
      <form
        onSubmit={handleAdd}
        className="surface-card p-4 flex flex-col sm:flex-row sm:items-center gap-3"
      >
        <div className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] shrink-0">
          Add Custom Basket
        </div>
        <input
          value={newLabel}
          onChange={(e) => setNewLabel(e.target.value)}
          placeholder="e.g. Research Track / Systems Focus"
          className="flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--gold-border)] focus:outline-none"
        />
        <input
          type="number"
          min={0}
          max={60}
          value={newTarget}
          onChange={(e) => setNewTarget(Number(e.target.value) || 0)}
          className="w-20 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-center font-mono text-xs font-bold text-[var(--text-primary)] focus:border-[var(--gold-border)] focus:outline-none"
        />
        <button
          type="submit"
          className="gold-btn inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold cursor-pointer"
        >
          <Plus size={13} /> Add Basket
        </button>
      </form>
    </div>
  );
}
