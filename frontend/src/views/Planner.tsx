"use client";

import { useState, useMemo } from "react";
import { useTitle } from "../hooks/useTitle";
import CurriculumTable from "../components/planner/CurriculumTable";
import {
  CURRICULUM_COHORTS,
  CURRICULUM_PLANS,
  type CurriculumCohortKey,
} from "../../constants/semesterplan";
import CommunityFeedback from "../components/planner/CommunityFeedback";
import { useAuth } from "../hooks/useAuth";
import {
  ExternalLink,
  Download,
  AlertCircle,
  Calendar,
  BookOpen,
} from "lucide-react";

const NORMS_PDF_PATH = "/pdfs/Adv13_Norms for BTech Programme_Nov. 2026.pdf";

const Planner = () => {
  const { user } = useAuth();
  const [selectedCohort, setSelectedCohort] =
    useState<CurriculumCohortKey>("2025_26");
  const [selectedBranch, setSelectedBranch] = useState( user?.details?.branch||
    "Computer Science & Engineering",
  );
  useTitle("Planner");
  

  const cohortMeta = useMemo(
    () =>
      CURRICULUM_COHORTS.find((c) => c.key === selectedCohort) ??
      CURRICULUM_COHORTS[0],
    [selectedCohort],
  );

  const availableBranches = useMemo(
    () => Object.keys(CURRICULUM_PLANS[selectedCohort]),
    [selectedCohort],
  );

  const handleCohortChange = (nextCohort: CurriculumCohortKey) => {
    setSelectedCohort(nextCohort);
    const nextBranches = Object.keys(CURRICULUM_PLANS[nextCohort]);
    if (!nextBranches.includes(selectedBranch)) {
      setSelectedBranch(nextBranches[0]);
    }
  };

  const activeCurriculum =
    CURRICULUM_PLANS[selectedCohort][selectedBranch] ??
    CURRICULUM_PLANS[selectedCohort][availableBranches[0]];

  const totalCredits = useMemo(
    () => activeCurriculum.reduce((sum, sem) => sum + sem.credits, 0),
    [activeCurriculum],
  );

  return (
    <div className="min-h-[calc(100dvh-4rem)] bg-[var(--bg-canvas)] p-4 px-3">
      <div className="mx-auto max-w-8xl space-y-6">
        <div className="surface-card p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                Semester Roadmap &amp; Curriculum
              </h1>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                {selectedBranch} · {cohortMeta.label} ({cohortMeta.annexure}) ·{" "}
                <span className="font-mono font-semibold text-[var(--gold-solid)]">
                  {totalCredits} cr
                </span>
              </p>
            </div>
            <div className="flex items-center gap-2">
              <a
                href={NORMS_PDF_PATH}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--gold-border)]"
              >
                <ExternalLink size={13} /> Norms PDF (Nov 2026)
              </a>
              <a
                href={NORMS_PDF_PATH}
                download={true}
                className="gold-btn inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold"
              >
                <Download size={13} /> Download
              </a>
            </div>
          </div>

          {/* Year / Admission Cohort Selector */}
          <div className="flex flex-col md:flex-row md:items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-3.5">
            <div className="flex items-center gap-2 shrink-0">
              <Calendar size={15} className="text-[var(--gold-solid)]" />
              <label
                htmlFor="admission-cohort-select"
                className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]"
              >
                Admission Year
              </label>
            </div>
            <select
              id="admission-cohort-select"
              value={selectedCohort}
              onChange={(e) =>
                handleCohortChange(e.target.value as CurriculumCohortKey)
              }
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] focus:border-[var(--gold-border)] focus:outline-none cursor-pointer sm:w-64"
            >
              {CURRICULUM_COHORTS.map((c) => (
                <option key={c.key} value={c.key}>
                  {c.label} ({c.annexure})
                </option>
              ))}
            </select>
            <p className="text-xs text-[var(--text-secondary)] flex-1">
              {cohortMeta.description}
            </p>
          </div>

          {cohortMeta.note && (
            <div className="flex items-start gap-2 rounded-xl border border-amber-500/25 bg-amber-500/10 px-3.5 py-2.5 text-xs text-amber-500">
              <AlertCircle size={14} className="shrink-0 mt-0.5" />
              <span>
                {cohortMeta.note} Always confirm final course offerings with
                your faculty adviser.
              </span>
            </div>
          )}

          {/* Branch Selector */}
          <div className="space-y-2">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              <BookOpen size={12} className="text-[var(--gold-solid)]" />
              Select Discipline ({availableBranches.length})
            </div>
            <div className="flex flex-wrap gap-2">
              {availableBranches.map((branch) => {
                const active = selectedBranch === branch;
                return (
                  <button
                    key={branch}
                    type="button"
                    onClick={() => setSelectedBranch(branch)}
                    className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                      active
                        ? "gold-btn"
                        : "border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--gold-border)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {branch}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <CurriculumTable curriculum={activeCurriculum} />

        {/* {user && <CommunityFeedback currentUser={user} />} */}
      </div>
    </div>
  );
};

export default Planner;
