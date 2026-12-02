"use client";

import React from "react";
import { Check } from "lucide-react";
import { type CourseEntry } from "../../../constants/timetabletypes";

type TimeTableProp = {
  course: CourseEntry;
  cources: CourseEntry[];
  setCources: React.Dispatch<React.SetStateAction<CourseEntry[]>>;
};

export const TimeTableRows: React.FC<TimeTableProp> = ({
  course,
  cources,
  setCources,
}) => {
  const selected = cources.some(
    (c) => c["Course Code"] === course["Course Code"],
  );

  const handleToggle = (courseItem: CourseEntry) => {
    setCources((prev) => {
      const exists = prev.some(
        (c) => c["Course Code"] === courseItem["Course Code"],
      );
      if (exists) {
        return prev.filter(
          (c) => c["Course Code"] !== courseItem["Course Code"],
        );
      }
      return [...prev, courseItem];
    });
  };

  return (
    <li
      onClick={() => handleToggle(course)}
      className={`flex items-center justify-between gap-3 px-3.5 py-2.5 cursor-pointer rounded-xl border transition-all ${
        selected
          ? "border-[var(--gold-border)] bg-[var(--gold-soft)]"
          : "border-[var(--border-subtle)] bg-[var(--bg-elevated)]/50 hover:border-[var(--border-strong)]"
      }`}
    >
      <div className="flex items-center gap-3 min-w-0 flex-1">
        <span
          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
            selected
              ? "border-[var(--gold-solid)] bg-[var(--gold-solid)] text-[var(--gold-contrast)]"
              : "border-[var(--border-strong)] bg-[var(--bg-surface)]"
          }`}
        >
          {selected && <Check size={13} strokeWidth={3} />}
        </span>
        <span className="text-xs font-mono font-bold text-[var(--gold-solid)] shrink-0">
          {course["Course Code"]}
        </span>
        <span className="text-sm font-medium text-[var(--text-primary)] truncate min-w-0">
          {course["Course Name"]}
        </span>
      </div>

      {course.Credits !== undefined && (
        <span className="font-mono text-[11px] font-semibold text-[var(--text-muted)] bg-[var(--bg-surface)] border border-[var(--border-subtle)] px-2 py-0.5 rounded-md shrink-0">
          {course.Credits} cr
        </span>
      )}
    </li>
  );
};
