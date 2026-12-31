"use client";

import { useState, useEffect, type JSX } from "react";
import { courseMasterList } from "../../constants/courses";
import { normalizeCode } from "../../constants/gradRules";
import api from "../../services/api";
import { useAuth } from "../../hooks/useAuth";
import { ClipboardList } from "lucide-react";

export interface CourseRecord {
  code: string;
  grade: string;
}

export interface SemesterPayload {
  semester: number;
  courses: CourseRecord[];
}

export interface CourseCodesPayload {
  codes: string[];
}

export interface SemesterData {
  courses: CourseRecord[];
  saved: boolean;
}

const VALID_GRADES = new Set([
  "AA",
  "AB",
  "BB",
  "BC",
  "CC",
  "CD",
  "DD",
  "A+",
  "A",
  "A-",
  "B+",
  "B",
  "B-",
  "C+",
  "C",
  "C-",
  "D+",
  "D",
  "D-",
  "F",
  "FF",
  "P",
  "PP",
  "NP",
  "S",
  "U",
  "W",
  "I",
  "AU",
]);

function lookupMaster(code: string) {
  if (courseMasterList[code]) return courseMasterList[code];
  const norm = normalizeCode(code);
  if (courseMasterList[norm]) return courseMasterList[norm];
  const foundKey = Object.keys(courseMasterList).find(
    (k) => normalizeCode(k) === norm,
  );
  return foundKey ? courseMasterList[foundKey] : undefined;
}

export function parsePortalPaste(raw: string): CourseRecord[] {
  const lines = raw
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
  const results: CourseRecord[] = [];
  const seen = new Set<string>();

  for (const line of lines) {
    const tokens = line.split(/\s+/);
    if (tokens.length < 3) continue;

    const grade = tokens[tokens.length - 1].toUpperCase();
    if (!VALID_GRADES.has(grade)) continue;

    // Preserves special topic suffixes like CE 691-VI, HS 491-XI, etc.
    const codeMatch = line.match(/\b([A-Z]{2,3})\s*(\d{3}(?:-[IVX]+)?)\b/i);
    if (!codeMatch) continue;

    const code = normalizeCode(codeMatch[1] + codeMatch[2]);
    if (!seen.has(code)) {
      seen.add(code);
      results.push({ code, grade });
    }
  }

  return results;
}

function Spinner({ className = "w-3.5 h-3.5" }: { className?: string }): JSX.Element {
  return (
    <svg
      className={`animate-spin ${className}`}
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8v8z"
      />
    </svg>
  );
}

function GradeBadge({ grade }: { grade: string }): JSX.Element {
  const good = ["A+", "A", "A-", "B+", "B"].includes(grade);
  const ok = ["B-", "C+", "C", "C-"].includes(grade);
  const cls = good
    ? "bg-emerald-500/15 text-emerald-500 border-emerald-500/25"
    : ok
      ? "bg-[var(--gold-soft)] text-[var(--gold-solid)] border-[var(--gold-border)]"
      : "bg-rose-500/15 text-rose-500 border-rose-500/25";
  return (
    <span
      className={`rounded-full border px-2.5 py-0.5 font-mono text-xs font-bold ${cls}`}
    >
      {grade}
    </span>
  );
}

function CourseTableRow({
  record,
  editing,
  onGradeChange,
}: {
  record: CourseRecord;
  editing: boolean;
  onGradeChange: (code: string, grade: string) => void;
}): JSX.Element {
  const master = lookupMaster(record.code);
  return (
    <li className="flex items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 px-3.5 py-2.5 transition-colors hover:border-[var(--gold-border)]">
      <span className="inline-block w-2 h-2 rounded-full shrink-0 bg-emerald-500" />
      <span className="text-xs font-mono font-semibold text-[var(--gold-solid)] shrink-0 w-20">
        {record.code}
      </span>
      <span className="flex-1 text-sm font-medium text-[var(--text-primary)] truncate min-w-0">
        {master?.title ?? record.code}
      </span>
      <span className="font-mono text-xs font-semibold text-[var(--text-muted)] shrink-0 w-10 text-center">
        {master?.credits !== undefined ? `${master.credits} cr` : "—"}
      </span>
      {editing ? (
        <input
          className="w-14 text-xs text-center border border-[var(--border-subtle)] rounded-lg px-1.5 py-1 font-mono font-bold focus:outline-none focus:border-[var(--gold-border)] bg-[var(--bg-surface)] text-[var(--text-primary)]"
          value={record.grade}
          onChange={(e) =>
            onGradeChange(record.code, e.target.value.toUpperCase())
          }
        />
      ) : (
        <div className="w-14 flex justify-end shrink-0">
          <GradeBadge grade={record.grade} />
        </div>
      )}
    </li>
  );
}

interface SemesterPanelProps {
  semesterName: string;
  semesterNum: number;
  existingCodes: string[];
  onSaved: (semNum: number, data: SemesterData) => void;
  onCoursesAdded: (codes: string[]) => void;
}

export default function SemesterPanel({
  semesterName,
  semesterNum,
  existingCodes,
  onSaved,
  onCoursesAdded,
}: SemesterPanelProps): JSX.Element {
  const [isFetching, setIsFetching] = useState<boolean>(true);
  const [fetchError, setFetchError] = useState<boolean>(false);
  const { setYourCourses } = useAuth();

  const [savedCourses, setSavedCourses] = useState<CourseRecord[] | null>(null);
  const [editing, setEditing] = useState<boolean>(false);
  const [pasteText, setPasteText] = useState<string>("");
  const [parsedCourses, setParsedCourses] = useState<CourseRecord[]>([]);
  const [parseError, setParseError] = useState<string>("");
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [saveError, setSaveError] = useState<string>("");

  useEffect(() => {
    let cancelled = false;

    const fetchSemester = async () => {
      setIsFetching(true);
      setFetchError(false);

      try {
        const res = await api.get(`/user/semester-details/${semesterNum}`);
        if (cancelled) return;

        const record = res.data?.semester;
        if (
          record &&
          Array.isArray(record.courses) &&
          record.courses.length > 0
        ) {
          const courses: CourseRecord[] = record.courses.map(
            (c: { code?: string; courseCode?: string; grade: string }) => ({
              code: c.code ?? c.courseCode ?? "",
              grade: c.grade,
            }),
          );
          setSavedCourses(courses);
          setParsedCourses(courses);
          setEditing(false);
        } else {
          setSavedCourses([]);
          setParsedCourses([]);
          setEditing(true);
        }
      } catch (err) {
        if (cancelled) return;
        console.error("Failed to fetch semester data:", err);
        setFetchError(true);
        setSavedCourses([]);
        setEditing(true);
      } finally {
        if (!cancelled) setIsFetching(false);
      }
    };

    void fetchSemester();
    return () => {
      cancelled = true;
    };
  }, [semesterNum]);

  const hasSavedData = savedCourses !== null && savedCourses.length > 0;
  const displayCourses = parsedCourses;

  const totalCredits = displayCourses.reduce(
    (sum, r) => sum + (lookupMaster(r.code)?.credits ?? 0),
    0,
  );

  const handleParse = () => {
    setParseError("");
    const results = parsePortalPaste(pasteText);
    if (results.length === 0) {
      setParseError(
        "Could not find any courses. Make sure you pasted the full semester result table.",
      );
      return;
    }
    setParsedCourses(results);
  };

  const handleGradeChange = (code: string, grade: string) => {
    setParsedCourses((prev) =>
      prev.map((r) => (r.code === code ? { ...r, grade } : r)),
    );
  };

  const handleSave = async () => {
    if (parsedCourses.length === 0) return;
    setSaveError("");
    setIsSaving(true);

    const normalizedCourses = parsedCourses.map((c) => ({
      code: normalizeCode(c.code),
      grade: c.grade.trim().toUpperCase(),
    }));

    const semPayload: SemesterPayload = {
      semester: semesterNum,
      courses: normalizedCourses,
    };

    try {
      const saveRes = await api.post("/user/semester-details", semPayload);
      const updatedAllCodes: string[] =
        saveRes.data?.courses ?? existingCodes;

      onCoursesAdded(normalizedCourses.map((c) => c.code));
      setYourCourses(updatedAllCodes);

      const saved: SemesterData = { courses: normalizedCourses, saved: true };
      setSavedCourses(normalizedCourses);
      setParsedCourses(normalizedCourses);
      onSaved(semesterNum, saved);
      setEditing(false);
    } catch (err: unknown) {
      console.error(err);
      setSaveError("Failed to save. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleEdit = () => {
    setPasteText("");
    setParseError("");
    setSaveError("");
    setParsedCourses(savedCourses ?? []);
    setEditing(true);
  };

  const handleCancel = () => {
    setParsedCourses(savedCourses ?? []);
    setEditing(false);
    setParseError("");
    setSaveError("");
  };

  if (isFetching) {
    return (
      <section className="flex-1 surface-card flex flex-col items-center justify-center py-20 gap-3">
        <Spinner className="w-5 h-5 text-[var(--gold-solid)]" />
        <p className="text-xs text-[var(--text-muted)]">
          Loading semester data…
        </p>
      </section>
    );
  }

  return (
    <main className="flex-1 min-w-0 flex flex-col gap-4">
      <div className="surface-card p-5 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <h1 className="text-xl font-bold text-[var(--text-primary)]">
            {semesterName}
          </h1>
          <p className="text-xs mt-0.5 text-[var(--text-secondary)] truncate">
            {displayCourses.length > 0
              ? `${displayCourses.length} courses · ${totalCredits} credits`
              : "No records yet"}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {!editing && hasSavedData && (
            <button
              type="button"
              onClick={handleEdit}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--gold-border)] cursor-pointer"
            >
              Edit
            </button>
          )}
          {editing && displayCourses.length > 0 && (
            <>
              <button
                type="button"
                onClick={handleCancel}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-secondary)] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSave}
                disabled={isSaving}
                className="gold-btn rounded-xl px-4 py-1.5 text-xs font-semibold disabled:opacity-60 flex items-center gap-1.5 cursor-pointer"
              >
                {isSaving && <Spinner />}
                {isSaving ? "Saving…" : "Save"}
              </button>
            </>
          )}
        </div>
      </div>

      {fetchError && (
        <div className="rounded-xl border border-rose-500/25 bg-rose-500/10 px-4 py-3 text-xs text-rose-500 font-medium">
          Could not load saved data. You can still import grades below.
        </div>
      )}

      {editing && (
        <section className="surface-card p-5 flex flex-col gap-3">
          <div>
            <h2 className="font-bold text-sm text-[var(--text-primary)]">
              Import Grades From IITGN Portal
            </h2>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">
              Go to your student portal → Results → copy the full semester table
              and paste below.
            </p>
          </div>

          <textarea
            className="w-full h-36 text-xs font-mono rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3.5 resize-none focus:outline-none focus:border-[var(--gold-border)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] placeholder:text-[9px]"
            placeholder={
              "2025-2026 Semester I  ES 101  Engineering Graphics  3  B-\n2025-2026 Semester I  MA 103  Calculus of Single Variable  4  A\n2025-2026 Semester I  HS 191  Introduction to Writing I  2  A-"
            }
            value={pasteText}
            onChange={(e) => {
              setPasteText(e.target.value);
              setParseError("");
            }}
          />

          {parseError && (
            <p className="text-xs text-rose-500 font-medium">{parseError}</p>
          )}

          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleParse}
              disabled={!pasteText.trim()}
              className="rounded-xl border border-[var(--gold-border)] bg-[var(--gold-soft)] px-4 py-2 text-xs font-semibold text-[var(--gold-solid)] hover:opacity-90 disabled:opacity-40 cursor-pointer"
            >
              Parse Grades
            </button>

            {displayCourses.length > 0 && (
              <button
                type="button"
                onClick={handleSave}
                disabled={isSaving}
                className="gold-btn rounded-xl px-4 py-2 text-xs font-semibold disabled:opacity-60 flex items-center gap-1.5 cursor-pointer"
              >
                {isSaving && <Spinner />}
                {isSaving ? "Saving…" : "Save Semester"}
              </button>
            )}
          </div>

          {saveError && (
            <p className="text-xs text-rose-500 font-medium">{saveError}</p>
          )}
        </section>
      )}

      {!editing && !hasSavedData && (
        <section className="surface-card flex flex-col items-center justify-center py-16 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--gold-border)] bg-[var(--gold-soft)] text-[var(--gold-solid)] mb-3">
            <ClipboardList size={22} />
          </div>
          <p className="text-sm font-semibold text-[var(--text-primary)]">
            No semester data imported yet.
          </p>
          <p className="text-xs text-[var(--text-muted)] mt-1 mb-5">
            Paste your portal results to get started.
          </p>
          <button
            type="button"
            onClick={handleEdit}
            className="gold-btn rounded-xl px-5 py-2 text-xs font-semibold cursor-pointer"
          >
            Import Grades
          </button>
        </section>
      )}

      {displayCourses.length > 0 && (
        <section className="surface-card overflow-hidden flex flex-col">
          <div className="flex items-center justify-between px-5 py-3.5 border-b border-[var(--border-subtle)]">
            <h2 className="font-bold flex items-center gap-2 min-w-0 text-sm text-[var(--text-primary)]">
              <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block shrink-0" />
              <span className="truncate">{semesterName} Courses</span>
            </h2>
            <div className="flex items-center gap-1.5 shrink-0 ml-2">
              <span className="rounded-full border border-[var(--gold-border)] bg-[var(--gold-soft)] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--gold-solid)]">
                {displayCourses.length} courses
              </span>
              <span className="rounded-full bg-[var(--bg-elevated)] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--text-primary)]">
                {totalCredits} cr
              </span>
              {hasSavedData && !editing && (
                <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-500">
                  Saved
                </span>
              )}
            </div>
          </div>

          <div className="overflow-y-auto p-3 max-h-[65dvh]">
            <ul className="flex flex-col gap-1.5">
              {displayCourses.map((record) => (
                <CourseTableRow
                  key={record.code}
                  record={record}
                  editing={editing}
                  onGradeChange={handleGradeChange}
                />
              ))}
            </ul>
          </div>
        </section>
      )}
    </main>
  );
}
