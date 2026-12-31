"use client";

import { useState, useMemo, useCallback, useEffect } from "react";
import { branches, instituteRequirements } from "../../constants/courses";
import { useAuth } from "../../hooks/useAuth";
import { Semsterdetails } from "../../constants/semesterplan";
import {
  MINORS,
  MINOR_COURSES,
  type Minor,
  type MinorCourse,
} from "../../constants/minors";

import RemainingCourses from "./RemainingCourses";
import CompletedCourses from "./CompletedCourses";
import SemesterPanel, { type SemesterData } from "./SemesterPanel";
import { Search } from "lucide-react";

type BranchKey = keyof typeof branches;

function semNameToNum(name: string): number {
  const m = name.match(/\d+/);
  return m ? parseInt(m[0], 10) : 0;
}

export default function SemesterWise() {
  const { user, yourCourses, setYourCourses } = useAuth();
  const semesterItems: string[] = useMemo(() => {
    const rest = Semsterdetails.slice(1);
    return [Semsterdetails[0], "Completed Courses", ...rest];
  }, []);
  const selectedBranch = user?.details?.branch || "Artificial Intelligence";

  const [selected, setSelected] = useState<string>(semesterItems[0]);
  const [search, setSearch] = useState<string>("");
  const [, setSemesterRecords] = useState<Record<number, SemesterData>>({});
  const [selectedMinor, setSelectedMinor] = useState<string | null>(null);

  useEffect(() => {
    setSelectedMinor(localStorage.getItem("selectedMinor"));
  }, []);

  const handleSemesterSaved = useCallback(
    (semNum: number, data: SemesterData) => {
      setSemesterRecords((prev) => ({ ...prev, [semNum]: data }));
    },
    [],
  );

  const handleCoursesAdded = useCallback(
    (newCodes: string[]) => {
      setYourCourses((prev) => {
        if (!prev) return newCodes;
        return Array.from(new Set([...prev, ...newCodes]));
      });
    },
    [setYourCourses],
  );

  const filteredSemesters = useMemo(
    () =>
      semesterItems.filter((item) =>
        item.toLowerCase().includes(search.toLowerCase()),
      ),
    [search, semesterItems],
  );

  const remainingCoreCourses = useMemo(() => {
    if (!yourCourses || !selectedBranch) return [];
    const completedSet = new Set(yourCourses);
    const branch =
      branches[selectedBranch as BranchKey] || Object.values(branches)[0];
    return branch.disciplineCoreCourses.filter(
      (course) => !completedSet.has(course.code),
    );
  }, [yourCourses, selectedBranch]);

  const remainingMandatoryCourses = useMemo(() => {
    if (!yourCourses) return [];
    const completedSet = new Set(yourCourses);
    const mandatoryCourses = [
      ...instituteRequirements.hssBasket.mandatoryCourses,
      ...instituteRequirements.mathBasket.mandatoryCourses,
    ];
    return mandatoryCourses.filter((course) => !completedSet.has(course.code));
  }, [yourCourses]);

  const activeMinorName = useMemo(() => {
    if (!selectedMinor) return null;
    return (
      MINORS.find((m: Minor) => m.code === selectedMinor)?.name || selectedMinor
    );
  }, [selectedMinor]);

  const remainingMinorCourses = useMemo(() => {
    if (!selectedMinor || !yourCourses) return [];
    const completedSet = new Set(yourCourses);
    return MINOR_COURSES.filter(
      (c: MinorCourse) =>
        c.minorCode === selectedMinor && !completedSet.has(c.courseCode),
    ).map((c: MinorCourse) => ({
      code: c.courseCode,
      title: c.courseName,
      credits: c.credits,
      note: c.note || undefined,
    }));
  }, [selectedMinor, yourCourses]);

  const isRemaining =
    selected === "Remaining Courses" || selected === semesterItems[0];
  const isCompleted = selected === "Completed Courses";
  const activeSemNum =
    isRemaining || isCompleted ? null : semNameToNum(selected);

  return (
    <div className="flex flex-col md:flex-row gap-5 p-4 sm:p-6 min-h-[calc(100dvh-4rem)] bg-[var(--bg-canvas)]">
      <aside className="w-full md:w-68 shrink-0 flex flex-col gap-3">
        <div className="relative">
          <Search
            size={15}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
          />
          <input
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] pl-9 pr-3 py-2 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--gold-border)] focus:outline-none"
            placeholder="Search semesters…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <ul className="flex flex-col gap-1.5 max-h-60 md:max-h-none overflow-y-auto md:overflow-visible">
          {filteredSemesters.map((name) => {
            const isActive = selected === name;
            return (
              <li key={name}>
                <button
                  type="button"
                  onClick={() => setSelected(name)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all flex items-center justify-between gap-2 border cursor-pointer ${
                    isActive
                      ? "bg-[var(--bg-elevated)] border-[var(--gold-border)] text-[var(--text-primary)]"
                      : "bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <span className="truncate">{name}</span>
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--gold-solid)] shrink-0" />
                  )}
                </button>
              </li>
            );
          })}

          {filteredSemesters.length === 0 && (
            <p className="text-xs text-[var(--text-muted)] text-center py-4">
              No semesters found
            </p>
          )}
        </ul>
      </aside>

      {isRemaining ? (
        <RemainingCourses
          remainingMandatoryCourses={remainingMandatoryCourses}
          yourCourses={remainingCoreCourses}
          remainingMinorCourses={remainingMinorCourses}
          minorName={activeMinorName}
        />
      ) : isCompleted ? (
        <CompletedCourses courseCodes={yourCourses ?? []} />
      ) : (
        activeSemNum !== null && (
          <SemesterPanel
            key={activeSemNum}
            semesterName={selected}
            semesterNum={activeSemNum}
            existingCodes={yourCourses ?? []}
            onSaved={handleSemesterSaved}
            onCoursesAdded={handleCoursesAdded}
          />
        )
      )}
    </div>
  );
}
