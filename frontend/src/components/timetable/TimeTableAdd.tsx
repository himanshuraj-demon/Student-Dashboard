"use client";

import React, { useState, useMemo } from "react";
import { TimeTableRows } from "./TimeTableRows";
import { type CourseEntry } from "../../../constants/timetabletypes";
import { COURSES } from "../../../constants/timetabledata";
import { Search, X } from "lucide-react";

type TimeTableProp = {
  cources: CourseEntry[];
  setCources: React.Dispatch<React.SetStateAction<CourseEntry[]>>;
  setAdding: React.Dispatch<React.SetStateAction<boolean>>;
};

const TimeTableAdd: React.FC<TimeTableProp> = ({
  cources,
  setCources,
  setAdding,
}) => {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COURSES;
    return COURSES.filter(
      (c) =>
        c["Course Name"]?.toLowerCase().includes(q) ||
        c["Course Code"].toLowerCase().includes(q),
    );
  }, [query]);

  const handleToggle = (course: CourseEntry) => {
    setCources((prev) =>
      prev.filter((c) => c["Course Code"] !== course["Course Code"]),
    );
  };

  const totalCredits = useMemo(() => {
    return cources.reduce((sum, c) => sum + (c.Credits ?? 3), 0);
  }, [cources]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="rounded-xl border border-[var(--gold-border)] bg-[var(--gold-soft)] px-3.5 py-2 text-xs font-semibold text-[var(--gold-solid)]">
            Total Credits:{" "}
            <span className="font-mono font-bold">{totalCredits}</span>
          </span>
        </div>

        <button
          type="button"
          className="gold-btn rounded-xl px-5 py-2.5 text-xs font-semibold cursor-pointer"
          onClick={() => setAdding(false)}
        >
          Generate TimeTable →
        </button>
      </div>

      {cources.length > 0 && (
        <div className="surface-card p-3.5">
          <ul className="flex flex-wrap gap-2">
            {cources.map((c) => (
              <li
                key={c["Course Code"]}
                onClick={() => handleToggle(c)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--gold-border)] bg-[var(--gold-soft)] px-3 py-1 text-xs font-semibold text-[var(--text-primary)] cursor-pointer hover:opacity-80 transition-opacity"
              >
                <span className="font-mono text-[var(--gold-solid)]">
                  {c["Course Code"]}
                </span>
                {c.Credits !== undefined && (
                  <span className="font-mono text-[10px] text-[var(--text-muted)]">
                    · {c.Credits} cr
                  </span>
                )}
                <X size={13} className="text-[var(--text-muted)]" />
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="surface-card p-2  space-y-3">
        <div className="relative">
          <Search
            size={15}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by course name or code…"
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] pl-9 pr-9 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--gold-border)] transition-colors"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <X size={15} />
            </button>
          )}
        </div>

        <ul className="space-y-1.5 h-fit overflow-y-auto pr-1">
          {filtered.length > 0 ? (
            filtered.map((c) => (
              <TimeTableRows
                key={c["Course Code"]}
                cources={cources}
                setCources={setCources}
                course={c}
              />
            ))
          ) : (
            <li className="text-center text-[var(--text-muted)] text-xs py-8">
              No courses match &quot;{query}&quot;
            </li>
          )}
        </ul>
      </div>
    </div>
  );
};

export default TimeTableAdd;
