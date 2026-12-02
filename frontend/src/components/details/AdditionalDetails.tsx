"use client";

import { useState } from "react";
import {
  Award,
  BookOpen,
  Plus,
  ChevronDown,
  ChevronUp,
  GraduationCap,
  Layers,
  CheckCircle2,
  Info,
} from "lucide-react";
import { data } from "../../../constants/courses";

type Tab = "honours" | "minor";
type Cohort = "2022" | "other";

const degreeOptions = [
  { label: "BTech", sub: "Base degree only", icon: BookOpen },
  { label: "BTech (Hons)", sub: "+20 credits in discipline", icon: Award },
  { label: "BTech + Minor", sub: "+20 credits in another field", icon: Layers },
  { label: "Hons + Minor", sub: "+20 + 20 credits", icon: GraduationCap },
];

export default function AdditionalDetails() {
  const [tab, setTab] = useState<Tab>("honours");
  const [cohort, setCohort] = useState<Cohort>("2022");
  const [noteOpen, setNoteOpen] = useState(false);

  const content = data[cohort][tab];

  return (
    <div className="surface-card p-5 sm:p-6">
      <div className="mb-6 flex items-start justify-between gap-4 flex-wrap">
        <div>
          <div className="mb-1 flex items-center gap-2">
            <GraduationCap size={18} className="text-[var(--gold-solid)]" />
            <h2 className="text-base font-bold text-[var(--text-primary)]">
              Additional Learning (Honours &amp; Minors)
            </h2>
          </div>
          <p className="text-xs text-[var(--text-secondary)]">
            Extra credential pathways on top of your BTech degree
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-1">
          {(["2022", "other"] as Cohort[]).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCohort(c)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                cohort === c
                  ? "gold-btn"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {c === "2022" ? "AY 2022+" : "Earlier"}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {degreeOptions.map(({ label, sub, icon: Icon }) => (
          <div
            key={label}
            className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 px-3.5 py-3"
          >
            <Icon size={15} className="mb-2 text-[var(--gold-solid)]" />
            <p className="text-xs font-semibold text-[var(--text-primary)]">
              {label}
            </p>
            <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">{sub}</p>
          </div>
        ))}
      </div>

      <div className="mb-5 flex gap-2">
        {(["honours", "minor"] as Tab[]).map((t) => {
          const active = tab === t;
          return (
            <button
              key={t}
              type="button"
              onClick={() => {
                setTab(t);
                setNoteOpen(false);
              }}
              className={`flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                active
                  ? "border-[var(--gold-border)] bg-[var(--gold-soft)] text-[var(--gold-solid)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {t === "honours" ? <Award size={13} /> : <Plus size={13} />}
              {t === "honours" ? "Honours" : "Minor"}
            </button>
          );
        })}
      </div>

      <div className="mb-4 flex flex-col gap-2.5">
        {content.points.map((point, i) => (
          <div key={i} className="flex items-start gap-2.5">
            <CheckCircle2
              size={15}
              className="mt-0.5 shrink-0 text-[var(--gold-solid)]"
            />
            <p className="text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
              {point}
            </p>
          </div>
        ))}
      </div>

      <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--gold-border)] bg-[var(--gold-soft)] px-4 py-1.5 text-xs font-semibold text-[var(--gold-solid)]">
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--gold-solid)]" />
        20 additional credits required
      </div>

      {content.note && (
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 overflow-hidden">
          <button
            type="button"
            onClick={() => setNoteOpen((p) => !p)}
            className="flex w-full items-center justify-between px-4 py-3 text-left cursor-pointer"
          >
            <span className="flex items-center gap-2 text-xs font-semibold text-[var(--text-primary)]">
              <Info size={13} className="text-[var(--gold-solid)]" />
              Dual degree / multiple programmes note
            </span>
            {noteOpen ? (
              <ChevronUp size={14} className="text-[var(--text-muted)]" />
            ) : (
              <ChevronDown size={14} className="text-[var(--text-muted)]" />
            )}
          </button>
          {noteOpen && (
            <p className="border-t border-[var(--border-subtle)] px-4 pb-4 pt-3 text-xs leading-relaxed text-[var(--text-secondary)]">
              {content.note}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
