"use client";

import type { Branch, Course, CourseBasket } from "../../../constants/types";
import { CourseRow } from "../../../constants/functions";
import { Search, ChevronDown, X } from "lucide-react";

interface BranchPanelProps {
  branch: Branch;
  courseQuery: string;
  setCourseQuery: React.Dispatch<React.SetStateAction<string>>;
  filteredCore: Course[];
  filteredBaskets: CourseBasket[];
  expandedBaskets: Record<string, boolean>;
  toggleBasket: (name: string) => void;
  openElectives: string;
}

export default function BranchPanel({
  branch,
  courseQuery,
  setCourseQuery,
  filteredCore,
  filteredBaskets,
  expandedBaskets,
  toggleBasket,
  openElectives,
}: BranchPanelProps) {
  return (
    <main className="flex-1 min-w-0 flex flex-col gap-4">
      {/* Header */}
      <div className="surface-card p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center rounded-full border border-[var(--gold-border)] bg-[var(--gold-soft)] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--gold-solid)]">
              {branch.branchCode}
            </span>
            <h1 className="mt-2 text-xl font-bold text-[var(--text-primary)]">
              {branch.branchName} Curriculum
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-[var(--text-secondary)]">
              Mandatory core courses, elective baskets, and credit distribution
              guidelines.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { label: "Total", value: branch.totalCredits },
              { label: "Core", value: branch.coreCredits },
              { label: "Elective", value: branch.electiveCredits },
            ].map(({ label, value }) => (
              <div
                key={label}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2 text-center"
              >
                <div className="font-mono text-lg font-bold text-[var(--text-primary)]">
                  {value}
                </div>
                <div className="text-[11px] text-[var(--text-muted)]">
                  {label} cr
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-2 border-t border-[var(--border-subtle)] pt-4 text-xs sm:grid-cols-2">
          <div className="flex gap-2">
            <span className="font-semibold uppercase tracking-wide text-[var(--gold-solid)] shrink-0 w-16">
              Science
            </span>
            <span className="text-[var(--text-secondary)]">
              {branch.mandatoryScienceBasketRequirements}
            </span>
          </div>
          <div className="flex gap-2">
            <span className="font-semibold uppercase tracking-wide text-[var(--gold-solid)] shrink-0 w-16">
              Math
            </span>
            <span className="text-[var(--text-secondary)]">
              {branch.mandatoryMathBasketRequirements}
            </span>
          </div>
          <div className="flex gap-2">
            <span className="font-semibold uppercase tracking-wide text-[var(--gold-solid)] shrink-0 w-16">
              Open El.
            </span>
            <span className="text-[var(--text-secondary)]">
              {openElectives}
            </span>
          </div>
          <div className="flex gap-2">
            <span className="font-semibold uppercase tracking-wide text-[var(--gold-solid)] shrink-0 w-16">
              Project
            </span>
            <span className="text-[var(--text-secondary)]">
              {branch.projectRequirements}
            </span>
          </div>
        </div>
      </div>

      {/* Filter Input */}
      <div className="relative">
        <Search
          size={15}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
        />
        <input
          className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] pl-9 pr-9 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--gold-border)] focus:outline-none"
          placeholder="Filter courses by name or code…"
          value={courseQuery}
          onChange={(e) => setCourseQuery(e.target.value)}
        />
        {courseQuery && (
          <button
            type="button"
            onClick={() => setCourseQuery("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <X size={15} />
          </button>
        )}
      </div>

      {/* Mandatory Core Courses */}
      <section className="surface-card overflow-hidden">
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-5 py-3.5">
          <h2 className="flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
            <span className="h-2 w-2 rounded-full bg-[var(--gold-solid)]" />
            Mandatory Core Courses
          </h2>
          <span className="rounded-full border border-[var(--gold-border)] bg-[var(--gold-soft)] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--gold-solid)]">
            {filteredCore.length} courses
          </span>
        </div>

        <ul className="flex flex-col gap-1.5 p-3">
          {filteredCore.length > 0 ? (
            filteredCore.map((c) => (
              <CourseRow
                key={c.code}
                course={c}
                type="core"
                query={courseQuery}
              />
            ))
          ) : (
            <p className="py-4 text-center text-xs text-[var(--text-muted)]">
              No matching courses
            </p>
          )}
        </ul>
      </section>

      {/* Elective Baskets */}
      {filteredBaskets.map((basket) => {
        const isOpen = expandedBaskets[basket.basketName] !== false;
        return (
          <section
            key={basket.basketName}
            className="surface-card overflow-hidden"
          >
            <button
              type="button"
              onClick={() => toggleBasket(basket.basketName)}
              className="flex w-full items-center justify-between border-b border-[var(--border-subtle)] px-5 py-3.5 text-left cursor-pointer hover:bg-[var(--bg-elevated)]/40 transition-colors"
            >
              <h2 className="flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
                <span className="h-2 w-2 rounded-full bg-amber-500" />
                <span>{basket.basketName}</span>
                <span className="font-mono text-[11px] font-normal text-[var(--text-muted)]">
                  · min {basket.minimumCredits} cr
                </span>
              </h2>
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-[var(--bg-elevated)] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--text-secondary)]">
                  {basket.courses.length} courses
                </span>
                <ChevronDown
                  size={16}
                  className={`text-[var(--text-muted)] transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </div>
            </button>

            {isOpen && (
              <ul className="flex flex-col gap-1.5 p-3">
                {basket.courses.map((c) => (
                  <CourseRow
                    key={c.code}
                    course={c}
                    type="elective"
                    query={courseQuery}
                  />
                ))}
              </ul>
            )}
          </section>
        );
      })}

      {filteredBaskets.length === 0 && courseQuery && (
        <p className="py-6 text-center text-xs text-[var(--text-muted)]">
          No elective courses match your search
        </p>
      )}
    </main>
  );
}
