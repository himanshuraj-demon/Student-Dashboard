"use client";

import { useState } from "react";
import { getMinorOptions } from "../../constants/gradRules";
import type { GradEngine } from "../../lib/gradPlanner/engine";
import type { GradPlanState, PlanGoal } from "../../types/gradPlan";
import { Award, CheckCircle2, Circle, Plus, Trash2, Info } from "lucide-react";

interface GoalTrackerProps {
  plan: GradPlanState;
  engine: GradEngine;
  onAddGoal: (goal: PlanGoal) => void;
  onDropGoal: (goalId: string) => void;
}

export default function GoalTracker({
  plan,
  engine,
  onAddGoal,
  onDropGoal,
}: GoalTrackerProps) {
  const [selectedMinorCode, setSelectedMinorCode] = useState("CSE");
  const eligibleMinors = getMinorOptions(plan.branch);
  const hasHonours = plan.goals.some((g) => g.id === "honours");

  const handleAddMinor = () => {
    const found = eligibleMinors.find((m) => m.code === selectedMinorCode);
    if (!found) return;
    onAddGoal({
      id: `minor:${found.code}`,
      type: "minor",
      label: `Minor in ${found.name}`,
      minorCode: found.code,
    });
  };

  return (
    <div className="space-y-5">
      {/* Controls */}
      <div className="surface-card p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-sm font-bold text-[var(--text-primary)] flex items-center gap-2">
            <Award size={16} className="text-[var(--gold-solid)]" />
            Honours &amp; Minor Tracking
          </h2>
          <p className="text-xs text-[var(--text-secondary)]">
            Shared Open Electives used across ALL goals:{" "}
            <span className="font-mono font-bold text-[var(--gold-solid)]">
              {engine.totals.sharedOECredits} / 8 cr
            </span>{" "}
            (max 2 Open Electives per Advisory 13C).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {!hasHonours && (
            <button
              type="button"
              onClick={() =>
                onAddGoal({
                  id: "honours",
                  type: "honours",
                  label: `BTech (Honours) — ${plan.branch}`,
                })
              }
              className="rounded-xl border border-[var(--gold-border)] bg-[var(--gold-soft)] px-3.5 py-2 text-xs font-semibold text-[var(--gold-solid)] hover:opacity-90 cursor-pointer"
            >
              + Track Honours
            </button>
          )}
          <select
            value={selectedMinorCode}
            onChange={(e) => setSelectedMinorCode(e.target.value)}
            className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] focus:border-[var(--gold-border)] focus:outline-none cursor-pointer"
          >
            {eligibleMinors.map((m) => (
              <option key={m.code} value={m.code}>
                {m.name} ({m.code})
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={handleAddMinor}
            className="gold-btn inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold cursor-pointer"
          >
            <Plus size={13} /> Add Minor
          </button>
        </div>
      </div>

      {/* Empty State */}
      {engine.goals.length === 0 ? (
        <div className="surface-card p-10 text-center space-y-2">
          <Award size={32} className="mx-auto text-[var(--text-muted)]" />
          <h3 className="text-sm font-bold text-[var(--text-primary)]">
            No Honours or Minor tracked yet
          </h3>
          <p className="text-xs text-[var(--text-secondary)] max-w-md mx-auto">
            Add Honours or any minor above, then tag courses in your Semester
            Board with that goal to check Advisory 13 &amp; 63 compliance live.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {engine.goals.map((gp) => (
            <div key={gp.goal.id} className="surface-card p-5 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="rounded-full border border-[var(--gold-border)] bg-[var(--gold-soft)] px-2.5 py-0.5 text-[10px] font-semibold text-[var(--gold-solid)] uppercase">
                      {gp.goal.type}
                    </span>
                    {gp.complete && (
                      <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-500">
                        Requirements Met
                      </span>
                    )}
                  </div>
                  <h3 className="mt-1.5 text-base font-bold text-[var(--text-primary)]">
                    {gp.goal.label}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => onDropGoal(gp.goal.id)}
                  className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-rose-500/10 hover:text-rose-500 cursor-pointer"
                  title="Remove goal"
                >
                  <Trash2 size={14} />
                </button>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[var(--text-muted)] font-semibold">
                    Credits Assigned
                  </span>
                  <span className="font-mono font-bold text-[var(--gold-solid)]">
                    {gp.credits} / {gp.target} cr
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
                  <div
                    className="gold-btn h-full rounded-full transition-all"
                    style={{
                      width: `${Math.min(100, (gp.credits / gp.target) * 100)}%`,
                    }}
                  />
                </div>
              </div>

              <ul className="space-y-2">
                {gp.rules.map((r, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs">
                    {r.ok ? (
                      <CheckCircle2
                        size={14}
                        className="shrink-0 mt-0.5 text-emerald-500"
                      />
                    ) : (
                      <Circle
                        size={14}
                        className="shrink-0 mt-0.5 text-amber-500"
                      />
                    )}
                    <div>
                      <div className="font-semibold text-[var(--text-primary)]">
                        {r.label}
                      </div>
                      <div className="text-[11px] text-[var(--text-muted)]">
                        {r.detail}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {gp.sharedOE > 0 && (
                <div className="flex items-center gap-1.5 rounded-lg bg-[var(--bg-elevated)] px-3 py-2 text-[11px] text-[var(--text-secondary)]">
                  <Info size={12} className="text-[var(--gold-solid)] shrink-0" />
                  Uses {gp.sharedOE} cr from base programme Open Electives.
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
