"use client";

import type { Course } from "../../../constants/types";
import { CourseRow } from "../../../constants/functions";
import { Search, X } from "lucide-react";

interface AllCoursesPanelProps {
  allCoursesQuery: string;
  setAllCoursesQuery: React.Dispatch<React.SetStateAction<string>>;
  allCoursesFiltered: [string, Course][];
  allSceinceBasket: [string, Course][];
  yourCoursesFiltered: Course[];
  yourCourses: string[] | null;
}

export default function AllCoursesPanel({
  allCoursesQuery,
  setAllCoursesQuery,
  allCoursesFiltered,
  allSceinceBasket,
  yourCoursesFiltered,
  yourCourses,
}: AllCoursesPanelProps) {
  return (
    <main className="flex-1 min-w-0 flex flex-col gap-4">
      <div className="surface-card p-5 sm:p-6">
        <h1 className="text-xl font-bold text-[var(--text-primary)]">
          IIT Gandhinagar Course Progress Tracker
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-[var(--text-secondary)]">
          Browse all institute courses, track completed credits, and search the
          science &amp; math baskets.
        </p>
      </div>

      <div className="relative">
        <Search
          size={15}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
        />
        <input
          className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] pl-9 pr-9 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--gold-border)] focus:outline-none"
          placeholder="Search courses by name or code…"
          value={allCoursesQuery}
          onChange={(e) => setAllCoursesQuery(e.target.value)}
        />
        {allCoursesQuery && (
          <button
            type="button"
            onClick={() => setAllCoursesQuery("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <X size={15} />
          </button>
        )}
      </div>

      {/* Your Courses */}
      <section className="surface-card overflow-hidden">
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-5 py-3.5">
          <h2 className="flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Your Completed Courses
          </h2>
          {yourCourses !== null && (
            <div className="flex items-center gap-1.5">
              <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-500">
                {yourCoursesFiltered.length} courses
              </span>
              <span className="rounded-full bg-[var(--bg-elevated)] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--text-primary)]">
                {yourCoursesFiltered.reduce((sum, c) => sum + c.credits, 0)} cr
              </span>
            </div>
          )}
        </div>
        <div className="p-3">
          {yourCoursesFiltered.length > 0 ? (
            <ul className="flex flex-col gap-1.5">
              {yourCoursesFiltered.map((c) => (
                <CourseRow
                  key={c.code}
                  course={c}
                  type="basket"
                  query={allCoursesQuery}
                />
              ))}
            </ul>
          ) : (
            <p className="py-8 text-center text-xs text-[var(--text-muted)]">
              {allCoursesQuery
                ? "No completed courses match your search"
                : "No courses added yet. Import grades in Analytics to sync."}
            </p>
          )}
        </div>
      </section>

      {/* Science & Math Basket */}
      <section className="surface-card overflow-hidden">
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-5 py-3.5">
          <h2 className="flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
            <span className="h-2 w-2 rounded-full bg-[var(--gold-solid)]" />
            Science &amp; Math Basket
          </h2>
          <span className="rounded-full bg-[var(--bg-elevated)] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--text-secondary)]">
            {allSceinceBasket.length} courses
          </span>
        </div>
        <ul className="flex flex-col gap-1.5 p-3 overflow-y-auto max-h-96">
          {allSceinceBasket.length > 0 ? (
            allSceinceBasket.map(([code, course]) => (
              <CourseRow
                key={code}
                course={{ ...course }}
                type="elective"
                query={allCoursesQuery}
              />
            ))
          ) : (
            <p className="py-4 text-center text-xs text-[var(--text-muted)]">
              No courses match your search
            </p>
          )}
        </ul>
      </section>

      {/* Full Catalogue */}
      <section className="surface-card overflow-hidden">
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-5 py-3.5">
          <h2 className="flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
            <span className="h-2 w-2 rounded-full bg-sky-500" />
            Course Catalogue
          </h2>
          <span className="rounded-full bg-[var(--bg-elevated)] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--text-secondary)]">
            {allCoursesFiltered.length} courses
          </span>
        </div>
        <ul className="flex flex-col gap-1.5 p-3 overflow-y-auto max-h-96">
          {allCoursesFiltered.length > 0 ? (
            allCoursesFiltered.map(([code, course]) => (
              <CourseRow
                key={code}
                course={{ ...course }}
                type="your"
                query={allCoursesQuery}
              />
            ))
          ) : (
            <p className="py-4 text-center text-xs text-[var(--text-muted)]">
              No courses match your search
            </p>
          )}
        </ul>
      </section>
    </main>
  );
}
