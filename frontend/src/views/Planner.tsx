"use client";

import { useState } from "react";
import { useTitle } from "../hooks/useTitle";
import CurriculumTable from "../components/planner/CurriculumTable";
import {
  curriculumPathway1,
  Chemical,
  Civil,
  ComputerScience,
  Electrical,
  Mechanical,
  Materials,
} from "../../constants/semesterplan";
import CommunityFeedback from "../components/planner/CommunityFeedback";
import { useAuth } from "../hooks/useAuth";
import { ExternalLink, Download, AlertCircle } from "lucide-react";

const Branch: string[] = [
  "Artificial Intelligence",
  "Chemical Engineering",
  "Civil Engineering",
  "Computer Science & Engineering",
  "Electrical Engineering",
  "Materials Engineering",
  "Mechanical Engineering",
];

const curriculumMap = {
  "Artificial Intelligence": curriculumPathway1,
  "Chemical Engineering": Chemical,
  "Civil Engineering": Civil,
  "Computer Science & Engineering": ComputerScience,
  "Electrical Engineering": Electrical,
  "Materials Engineering": Materials,
  "Mechanical Engineering": Mechanical,
};

const Planner = () => {
  const [selectedBranch, setSelectedBranch] = useState(
    "Computer Science & Engineering",
  );
  useTitle("Planner");
  const { user } = useAuth();

  return (
    <div className="min-h-[calc(100dvh-4rem)] bg-[var(--bg-canvas)] p-4 sm:p-6">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="surface-card p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                Semester Roadmap &amp; Curriculum
              </h1>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                {selectedBranch} · Official semester-wise credit plan
              </p>
            </div>
            <div className="flex items-center gap-2">
              <a
                href="/pdfs/Adv13_Norms for BTech Programme_28 Jan 2026.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--gold-border)]"
              >
                <ExternalLink size={13} /> Norms PDF
              </a>
              <a
                href="/pdfs/Adv13_Norms for BTech Programme_28 Jan 2026.pdf"
                download={true}
                className="gold-btn inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold"
              >
                <Download size={13} /> Download
              </a>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-amber-500/25 bg-amber-500/10 px-3.5 py-2 text-xs text-amber-500">
            <AlertCircle size={14} className="shrink-0" />
            <span>
              Advisory data provided by institute archives — please confirm
              current-year updates with your faculty adviser.
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {Branch.map((branch) => {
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

        <CurriculumTable
          curriculum={
            curriculumMap[selectedBranch as keyof typeof curriculumMap]
          }
        />

        {user && <CommunityFeedback currentUser={user} />}
      </div>
    </div>
  );
};

export default Planner;
