"use client";

import React from "react";
import { instituteRequirements } from "../../../constants/courses";

const COLORS = [
  "#dfb654",
  "#3b82f6",
  "#10b981",
  "#f59e0b",
  "#8b5cf6",
  "#06b6d4",
];

type RowProps = {
  label: string;
  value: React.ReactNode;
  colorDot?: string;
};

function Row({ label, value, colorDot }: RowProps) {
  return (
    <li className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/50 px-3.5 py-2.5">
      <div className="flex items-center gap-2.5 min-w-0">
        {colorDot !== undefined && (
          <span
            className="inline-block w-2.5 h-2.5 rounded-full shrink-0"
            style={{ backgroundColor: colorDot }}
          />
        )}
        <span className="text-xs sm:text-sm font-medium text-[var(--text-primary)]">
          {label}
        </span>
      </div>
      <span className="font-mono text-[8px] sm:text-sm font-semibold text-[var(--gold-solid)] shrink-0">
        {value}
      </span>
    </li>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="surface-card p-5">
      <h2 className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-widest mb-3">
        {title}
      </h2>
      <ul className="flex flex-col gap-2">{children}</ul>
    </div>
  );
}

export default function InstituteRequirements() {
  const r = instituteRequirements;

  return (
    <div className="space-y-4">
      <h2 className="text-lg sm:text-xl font-bold text-center text-[var(--text-primary)]">
        Institute Mandatory Courses
      </h2>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Section title="HSS Basket">
          {r.hssBasket.mandatoryCourses.map((c, i) => (
            <Row
              key={c.code}
              colorDot={COLORS[i % COLORS.length]}
              label={`${c.code} — ${c.title}`}
              value={`${c.credits} cr`}
            />
          ))}
          <Row
            label="Elective Credits"
            value={`${r.hssBasket.electiveCredits} cr`}
          />
          <Row
            label="General Education Credits"
            value={`${r.hssBasket.generalEducationCredits} cr`}
          />
          <Row
            label="Total Credits"
            value={`${r.hssBasket.totalCredits} cr`}
          />
        </Section>

        <Section title="Math Basket">
          {r.mathBasket.mandatoryCourses.map((c, i) => (
            <Row
              key={c.code}
              colorDot={COLORS[i % COLORS.length]}
              label={`${c.code} — ${c.title}`}
              value={`${c.credits} cr`}
            />
          ))}
          <Row
            label="Additional Basket Credits"
            value={`${r.mathBasket.basketCredits} cr`}
          />
        </Section>

        <Section title="Science Basket">
          <Row
            label="Basket Credits"
            value={`${r.scienceBasket.basketCredits} cr`}
          />
          <Row
            label="Basic Science Elective Credits"
            value={`${r.scienceBasket.basicScienceElectiveCredits} cr`}
          />
          <Row
            label="Allowed Areas"
            value={r.scienceBasket.allowedAreas.join(", ")}
          />
        </Section>

        <Section title="Materials Basket (Choose One)">
          {r.materialsBasket.options.map((c, i) => (
            <Row
              key={c.code}
              colorDot={COLORS[i % COLORS.length]}
              label={`${c.code} — ${c.title}`}
              value={`${c.credits} cr`}
            />
          ))}
          <Row
            label="Total Credits Required"
            value={`${r.materialsBasket.totalCredits} cr`}
          />
        </Section>

        <Section title="Open Project & Electives">
          <Row
            label={`Open Project (${r.openProject.courseCode})`}
            value={`${r.openProject.mandatoryCredits} cr`}
          />
          <Row
            label="Open Electives (2022–2024)"
            value={`${r.openElectives.admitted_2022_to_2024} cr`}
          />
          <Row
            label="Open Electives (2025+)"
            value={`${r.openElectives.admitted_2025_onwards} cr`}
          />
        </Section>

        <Section title="Physical Education & Graduation">
          <Row
            label="Mandatory Semesters"
            value={r.physicalEducation.mandatorySemesters}
          />
          <Row label="PE Credits" value={r.physicalEducation.credits} />
          <Row
            label="Graduation Credit Range"
            value={r.graduationCredits.range}
          />
        </Section>
      </div>
    </div>
  );
}
