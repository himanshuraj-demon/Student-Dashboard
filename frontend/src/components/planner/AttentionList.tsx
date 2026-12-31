"use client";

import type { GradEngine } from "../../lib/gradPlanner/engine";
import { AlertOctagon, AlertTriangle, Info, CheckCircle2 } from "lucide-react";

interface AttentionListProps {
  engine: GradEngine;
  onJumpToBasket: (basketId: string) => void;
}

export default function AttentionList({
  engine,
  onJumpToBasket,
}: AttentionListProps) {
  const blocks = engine.checks.filter((c) => c.severity === "block");
  const warns = engine.checks.filter((c) => c.severity === "warn");
  const infos = engine.checks.filter((c) => c.severity === "info");

  if (blocks.length === 0 && warns.length === 0 && infos.length === 0) {
    return (
      <div className="surface-card p-10 text-center space-y-2">
        <CheckCircle2 size={34} className="mx-auto text-emerald-500" />
        <h3 className="text-base font-bold text-[var(--text-primary)]">
          All checks look clean!
        </h3>
      </div>
    );
  }

  const renderSection = (
    title: string,
    items: typeof engine.checks,
    icon: React.ReactNode,
    borderClass: string,
    bgClass: string,
  ) => {
    if (!items.length) return null;
    return (
      <div className="space-y-2.5">
        <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--text-muted)]">
          {title} ({items.length})
        </h3>
        <div className="space-y-2">
          {items.map((item) => (
            <div
              key={item.id}
              className={`rounded-xl border p-4 flex items-start justify-between gap-3 ${borderClass} ${bgClass}`}
            >
              <div className="flex items-start gap-2.5 min-w-0">
                <div className="shrink-0 mt-0.5">{icon}</div>
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-[var(--text-primary)]">
                    {item.title}
                  </div>
                  <p className="mt-0.5 text-xs text-[var(--text-secondary)] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </div>
              {item.basketId && (
                <button
                  type="button"
                  onClick={() => onJumpToBasket(item.basketId!)}
                  className="shrink-0 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text-primary)] hover:border-[var(--gold-border)] cursor-pointer"
                >
                  Open Basket
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {renderSection(
        "Blocking Issues",
        blocks,
        <AlertOctagon size={16} className="text-rose-500" />,
        "border-rose-500/25",
        "bg-rose-500/8",
      )}
      {renderSection(
        "Warnings & Shortfalls",
        warns,
        <AlertTriangle size={16} className="text-amber-500" />,
        "border-amber-500/25",
        "bg-amber-500/8",
      )}
      {renderSection(
        "Advisory Reminders",
        infos,
        <Info size={16} className="text-sky-400" />,
        "border-sky-500/20",
        "bg-sky-500/6",
      )}
    </div>
  );
}
