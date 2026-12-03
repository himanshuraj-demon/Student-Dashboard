"use client";

import { useState } from "react";
import { useTitle } from "../hooks/useTitle";
import TimeTableAdd from "../components/timetable/TimeTableAdd";
import TimeTableGenerator from "../components/timetable/TimeTableGenerator";
import { type CourseEntry } from "../../constants/timetabletypes";
import { CalendarClock } from "lucide-react";

const Timetable = () => {
  const [cources, setCources] = useState<CourseEntry[]>([]);
  const [isAdding, setAdding] = useState(true);
  useTitle("Timetable");

  return (
    <div className="min-h-[calc(100dvh-4rem)] w-full bg-[var(--bg-canvas)] p-2">
      <div className="mx-auto max-w-7xl space-y-5 p-1">
        <div className="surface-card p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)] flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--gold-border)] bg-[var(--gold-soft)] text-[var(--gold-solid)]">
                <CalendarClock size={18} />
              </span>
              Generate TimeTable
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-[var(--text-secondary)]">
              Build conflict-free IIT Gandhinagar schedules, compare slots, and
              export PNG or PDF.
            </p>
          </div>
        </div>

        {isAdding ? (
          <TimeTableAdd
            cources={cources}
            setCources={setCources}
            setAdding={setAdding}
          />
        ) : (
          <TimeTableGenerator courses={cources} setAdding={setAdding} />
        )}
      </div>
    </div>
  );
};

export default Timetable;
