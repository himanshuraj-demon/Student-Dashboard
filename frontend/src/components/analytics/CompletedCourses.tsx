"use client";

import { useState, useMemo } from "react";
import { courseMasterList } from "../../constants/courses";
import { normalizeCode } from "../../constants/gradRules";
import { CourseRow } from "../../constants/functions";
import { Search, X } from "lucide-react";

interface CompletedCoursesProps {
  courseCodes: string[];
}

function lookupCourse(code: string) {
  if (courseMasterList[code]) return courseMasterList[code];
  const norm = normalizeCode(code);
  if (courseMasterList[norm]) return courseMasterList[norm];
  const foundKey = Object.keys(courseMasterList).find(
    (k) => normalizeCode(k) === norm,
  );
  return foundKey ? courseMasterList[foundKey] : undefined;
}

export default function CompletedCourses({
  courseCodes,
}: CompletedCoursesProps) {
  const [query, setQuery] = useState("");

  const courses = useMemo(() => {
    const seen = new Set<string>();
    const list: { code: string; title: string; credits: number }[] = [];
    for (const raw of courseCodes) {
      const norm = normalizeCode(raw);
      if (!norm || seen.has(norm)) continue;
      seen.add(norm);
      const meta = lookupCourse(raw);
      list.push({
        code: norm,
        title: meta?.title ?? norm,
        credits: meta?.credits ?? 0,
      });
    }
    return list;
  }, [courseCodes]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return courses;
    return courses.filter(
      (c) =>
        c.code.toLowerCase().includes(q) || c.title.toLowerCase().includes(q),
    );
  }, [courses, query]);

  const totalCredits = useMemo(
    () => filtered.reduce((sum, c) => sum + c.credits, 0),
    [filtered],
  );

  return (
    <main className="flex-1 min-w-0 flex flex-col gap-4">
      <div className="surface-card p-5 sm:p-6">
        <h1 className="text-xl font-bold text-[var(--text-primary)]">
          Your Completed Courses
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-[var(--text-secondary)]">
          All courses synced from your saved semester records across your degree.
        </p>
      </div>

      <div className="relative">
        <Search
          size={15}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
        />
        <input
          className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] pl-9 pr-9 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--gold-border)] focus:outline-none"
          placeholder="Search completed courses by name or code…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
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

      <section className="surface-card overflow-hidden">
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-5 py-3.5">
          <h2 className="flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Completed Courses
          </h2>
          <div className="flex items-center gap-1.5">
            <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-500">
              {filtered.length} courses
            </span>
            <span className="rounded-full bg-[var(--bg-elevated)] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--text-primary)]">
              {totalCredits} cr
            </span>
          </div>
        </div>
        <div className="p-3">
          {filtered.length > 0 ? (
            <ul className="flex flex-col gap-1.5">
              {filtered.map((c) => (
                <CourseRow
                  key={c.code}
                  course={c}
                  type="basket"
                  query={query}
                />
              ))}
            </ul>
          ) : (
            <p className="py-8 text-center text-xs text-[var(--text-muted)]">
              {query
                ? "No completed courses match your search"
                : "No courses added yet. Import grades in any Semester tab to sync."}
            </p>
          )}
        </div>
      </section>
    </main>
  );
}
