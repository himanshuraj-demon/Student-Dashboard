"use client";

import { useState, useMemo } from "react";
import {
  branches,
  courseMasterList,
  scienceandmathbascket,
} from "../../../constants/courses";
import { useAuth } from "../../hooks/useAuth";
import type { Course, CourseBasket, Branch } from "../../../constants/types";
import BranchPanel from "./BranchPanel";
import AllCoursesPanel from "./AllCoursesPanel";
import { Search } from "lucide-react";

type SidebarView = "branches" | "all-courses";
type BranchKey = keyof typeof branches;
interface ExpandedBasketsState {
  [basketName: string]: boolean;
}

export default function BranchCourses() {
  const { user, yourCourses } = useAuth();
  const branchNames = Object.keys(branches) as string[];

  const [sidebarView, setSidebarView] = useState<SidebarView>("branches");
  const [selected, setSelected] = useState<string>(
    user?.details?.branch || branchNames[0],
  );

  const [search, setSearch] = useState<string>("");
  const [courseQuery, setCourseQuery] = useState<string>("");
  const [allCoursesQuery, setAllCoursesQuery] = useState<string>("");
  const [expandedBaskets, setExpandedBaskets] = useState<ExpandedBasketsState>(
    {},
  );

  const filteredBranches = useMemo(
    (): string[] =>
      branchNames.filter((b) => b.toLowerCase().includes(search.toLowerCase())),
    [search, branchNames],
  );

  const branch = branches[selected as BranchKey] as Branch;

  const filteredCore = useMemo(
    (): Course[] =>
      branch.disciplineCoreCourses.filter(
        (c) =>
          !courseQuery ||
          c.title.toLowerCase().includes(courseQuery.toLowerCase()) ||
          c.code!.toLowerCase().includes(courseQuery.toLowerCase()),
      ),
    [branch, courseQuery],
  );

  const filteredBaskets = useMemo(
    (): CourseBasket[] =>
      branch.disciplineElectiveBaskets
        .map(
          (basket): CourseBasket => ({
            ...basket,
            courses: basket.courses.filter(
              (c: Course): boolean =>
                !courseQuery ||
                c.title.toLowerCase().includes(courseQuery.toLowerCase()) ||
                c.code!.toLowerCase().includes(courseQuery.toLowerCase()),
            ),
          }),
        )
        .filter((b: CourseBasket): boolean => b.courses.length > 0),
    [branch, courseQuery],
  );

  const allCoursesFiltered = useMemo(() => {
    const q = allCoursesQuery.toLowerCase();
    return Object.entries(courseMasterList).filter(
      ([code, course]) =>
        !q ||
        code.toLowerCase().includes(q) ||
        course.title.toLowerCase().includes(q),
    );
  }, [allCoursesQuery]);

  const allSceinceandMathBasket = useMemo(() => {
    const q = allCoursesQuery.toLowerCase();
    return Object.entries(scienceandmathbascket).filter(
      ([code, course]) =>
        !q ||
        code.toLowerCase().includes(q) ||
        course.title.toLowerCase().includes(q),
    );
  }, [allCoursesQuery]);

  const toggleBasket = (name: string): void =>
    setExpandedBaskets((prev) => ({ ...prev, [name]: !prev[name] }));

  const openElectives = Object.entries(branch.openElectiveRequirements)
    .map(([k, v]) => `${k.replace(/_/g, " ")}: ${v} cr`)
    .join(" · ");

  const yourCoursesDetails = useMemo(() => {
    if (!yourCourses) return [];
    return yourCourses
      .filter((code) => courseMasterList[code])
      .map((code) => ({ code, ...courseMasterList[code] }));
  }, [yourCourses]);

  const yourCoursesFiltered = useMemo(() => {
    const q = allCoursesQuery.toLowerCase();
    return yourCoursesDetails.filter(
      (c) =>
        !q ||
        c.code.toLowerCase().includes(q) ||
        c.title.toLowerCase().includes(q),
    );
  }, [yourCoursesDetails, allCoursesQuery]);

  return (
    <div className="flex flex-col md:flex-row gap-5 p-4 sm:p-6 min-h-[calc(100dvh-4rem)] bg-[var(--bg-canvas)]">
      {/* Sidebar */}
      <aside className="w-full md:w-72 shrink-0 flex flex-col gap-3">
        <div className="grid grid-cols-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1">
          <button
            type="button"
            onClick={() => setSidebarView("branches")}
            className={`rounded-lg py-2 text-xs font-semibold transition-all cursor-pointer ${
              sidebarView === "branches"
                ? "gold-btn"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            Branches
          </button>
          <button
            type="button"
            onClick={() => setSidebarView("all-courses")}
            className={`rounded-lg py-2 text-xs font-semibold transition-all cursor-pointer ${
              sidebarView === "all-courses"
                ? "gold-btn"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            All Courses
          </button>
        </div>

        {sidebarView === "branches" ? (
          <>
            <div className="relative">
              <Search
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
              />
              <input
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] pl-9 pr-3 py-2 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--gold-border)] focus:outline-none"
                placeholder="Search branches…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <ul className="flex flex-col gap-1.5">
              {filteredBranches.map((name) => {
                const b = branches[name as keyof typeof branches];
                const isActive = selected === name;
                const isUser = name === user?.details?.branch;
                return (
                  <li key={name}>
                    <button
                      type="button"
                      onClick={() => setSelected(name)}
                      className={`w-full text-left px-3 py-2.5 rounded-xl text-xs transition-all flex items-center justify-between gap-2 cursor-pointer border ${
                        isActive
                          ? "bg-[var(--bg-elevated)] border-[var(--gold-border)] text-[var(--text-primary)] shadow-xs"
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
                          {b.branchCode}
                        </span>
                        <span className="truncate font-medium">
                          {b.branchName}
                        </span>
                      </div>
                      {isUser && (
                        <span className="text-[10px] shrink-0 font-semibold px-2 py-0.5 rounded-full border border-[var(--gold-border)] bg-[var(--gold-soft)] text-[var(--gold-solid)]">
                          You
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
              {filteredBranches.length === 0 && (
                <p className="text-xs text-[var(--text-muted)] text-center py-4">
                  No branches found
                </p>
              )}
            </ul>
          </>
        ) : (
          <div className="surface-card p-5 flex flex-col gap-4">
            <div className="text-center">
              <div className="font-mono text-2xl font-bold text-[var(--text-primary)]">
                {Object.keys(courseMasterList).length}
              </div>
              <div className="text-xs text-[var(--text-muted)]">
                Total Courses
              </div>
            </div>
            <div className="h-px bg-[var(--border-subtle)]" />
            <div className="text-center">
              <div className="font-mono text-2xl font-bold text-[var(--gold-solid)]">
                {yourCourses?.length ?? 0}
              </div>
              <div className="text-xs text-[var(--text-muted)]">
                Your Completed
              </div>
            </div>
            <div className="h-px bg-[var(--border-subtle)]" />
            <div className="text-center">
              <div className="font-mono text-2xl font-bold text-emerald-500">
                {yourCoursesFiltered.reduce((sum, c) => sum + c.credits, 0)} cr
              </div>
              <div className="text-xs text-[var(--text-muted)]">
                Credits Completed
              </div>
            </div>
          </div>
        )}
      </aside>

      {sidebarView === "branches" ? (
        <BranchPanel
          branch={branch}
          courseQuery={courseQuery}
          setCourseQuery={setCourseQuery}
          filteredCore={filteredCore}
          filteredBaskets={filteredBaskets}
          expandedBaskets={expandedBaskets}
          toggleBasket={toggleBasket}
          openElectives={openElectives}
        />
      ) : (
        <AllCoursesPanel
          allCoursesQuery={allCoursesQuery}
          setAllCoursesQuery={setAllCoursesQuery}
          allSceinceBasket={allSceinceandMathBasket}
          allCoursesFiltered={allCoursesFiltered}
          yourCoursesFiltered={yourCoursesFiltered}
          yourCourses={yourCourses}
        />
      )}
    </div>
  );
}
