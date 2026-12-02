"use client";

import { useState, useMemo, useEffect } from "react";
import { useTitle } from "../hooks/useTitle";
import MinorPanel from "../components/cources/MinorPanel";
import { MINORS, MINOR_COURSES, type Minor } from "../../constants/minors";
import { useAuth } from "../hooks/useAuth";
import { Search } from "lucide-react";

export default function Minors() {
  useTitle("Minors");
  const { yourCourses } = useAuth();

  const [search, setSearch] = useState<string>("");
  const [selectedMinorItem, setSelectedMinorItem] = useState<string>("CSE");
  const [selectedMinor, setSelectedMinor] = useState<string | null>(null);

  useEffect(() => {
    setSelectedMinor(localStorage.getItem("selectedMinor"));
  }, []);

  const handleSetMinor = (minorCode: string) => {
    localStorage.setItem("selectedMinor", minorCode);
    setSelectedMinor(minorCode);
  };

  const handleRemoveMinor = () => {
    localStorage.removeItem("selectedMinor");
    setSelectedMinor(null);
  };

  const filteredMinors = useMemo(() => {
    const q = search.toLowerCase();
    return MINORS.filter(
      (m: Minor) =>
        m.code.toLowerCase().includes(q) || m.name.toLowerCase().includes(q),
    );
  }, [search]);

  return (
    <div className="flex flex-col md:flex-row gap-5 p-4 sm:p-6 min-h-[calc(100dvh-4rem)] bg-[var(--bg-canvas)]">
      <aside className="w-full md:w-72 shrink-0 flex flex-col gap-3">
        <div className="relative">
          <Search
            size={15}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
          />
          <input
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] pl-9 pr-3 py-2 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--gold-border)] focus:outline-none"
            placeholder="Search minors…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <ul className="flex flex-col gap-1.5 overflow-y-auto max-h-[45dvh] md:max-h-[65dvh] pr-1">
          {filteredMinors.map((minor: Minor) => {
            const isActive = selectedMinorItem === minor.code;
            const isSelected = selectedMinor === minor.code;
            return (
              <li key={minor.code}>
                <button
                  type="button"
                  onClick={() => setSelectedMinorItem(minor.code)}
                  className={`w-full text-left px-3 py-2.5 rounded-xl text-xs transition-all flex items-center justify-between gap-2 border cursor-pointer ${
                    isActive
                      ? "bg-[var(--bg-elevated)] border-[var(--gold-border)] text-[var(--text-primary)]"
                      : "bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className={`font-mono text-[10px] font-bold px-1.5 py-0.5 rounded ${
                        isActive
                          ? "bg-[var(--gold-soft)] text-[var(--gold-solid)]"
                          : "bg-[var(--bg-elevated)] text-[var(--text-muted)]"
                      }`}
                    >
                      {minor.code}
                    </span>
                    <span className="truncate font-medium">{minor.name}</span>
                  </div>
                  {isSelected && (
                    <span className="text-[10px] shrink-0 font-semibold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-500">
                      Active
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        <div className="surface-card p-4 flex flex-col gap-2.5">
          {selectedMinor ? (
            <>
              <div className="text-center">
                <div className="text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  Your Active Minor
                </div>
                <div className="mt-0.5 text-sm font-bold text-emerald-500 truncate">
                  {MINORS.find((m: Minor) => m.code === selectedMinor)?.name ||
                    selectedMinor}
                </div>
              </div>
              <div className="h-px bg-[var(--border-subtle)]" />
              <div className="text-center">
                <div className="font-mono text-2xl font-bold text-[var(--gold-solid)]">
                  {MINOR_COURSES.filter(
                    (c) =>
                      c.minorCode === selectedMinor &&
                      yourCourses?.includes(c.courseCode),
                  ).reduce((sum, c) => sum + c.credits, 0)}{" "}
                  / 20 cr
                </div>
                <div className="text-xs text-[var(--text-muted)]">
                  Credits Completed
                </div>
              </div>
            </>
          ) : (
            <div className="text-center py-2">
              <div className="text-xs font-semibold text-[var(--text-secondary)]">
                No active minor set
              </div>
              <div className="text-[11px] text-[var(--text-muted)] mt-1">
                Select a minor and click &quot;Set as My Minor&quot; to activate.
              </div>
            </div>
          )}
        </div>
      </aside>

      <MinorPanel
        minorCode={selectedMinorItem}
        yourCourses={yourCourses}
        selectedMinor={selectedMinor}
        onSetMinor={handleSetMinor}
        onRemoveMinor={handleRemoveMinor}
      />
    </div>
  );
}
