"use client";

import { useState } from "react";
import { CALENDAR_DATA, MONTHS_MAP } from "../../constants/calender";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

const CATEGORIES = {
  REGISTRATION: {
    label: "Registration",
    bg: "bg-sky-500/12 text-sky-500 border-sky-500/25",
    dot: "bg-sky-500",
  },
  CLASSES: {
    label: "Classes & Programs",
    bg: "bg-emerald-500/12 text-emerald-500 border-emerald-500/25",
    dot: "bg-emerald-500",
  },
  EXAMS: {
    label: "Examinations",
    bg: "bg-rose-500/12 text-rose-500 border-rose-500/25",
    dot: "bg-rose-500",
  },
  RECESS: {
    label: "Recess & Vacation",
    bg: "bg-amber-500/12 text-amber-500 border-amber-500/25",
    dot: "bg-amber-500",
  },
  DEADLINE: {
    label: "Deadlines & Ceremonies",
    bg: "bg-violet-500/12 text-violet-400 border-violet-500/25",
    dot: "bg-violet-500",
  },
};

export default function AcademicCalendar() {
  const [currentFilter, setCurrentFilter] = useState<string>("ALL");
  const [activeTab, setActiveTab] = useState<
    "Semester I" | "Semester II" | "Summer Term"
  >("Semester I");
  const [currentMonthIdx, setCurrentMonthIdx] = useState<number>(1);
  const [selectedDateStr, setSelectedDateStr] = useState<string | null>(null);

  const activeMonthConfig = MONTHS_MAP[currentMonthIdx];
  const getDaysInMonth = (month: number, year: number) =>
    new Date(year, month + 1, 0).getDate();
  const getFirstDayOffset = (month: number, year: number) =>
    new Date(year, month, 1).getDay();

  const totalDays = getDaysInMonth(activeMonthConfig.m, activeMonthConfig.y);
  const startOffset = getFirstDayOffset(
    activeMonthConfig.m,
    activeMonthConfig.y,
  );

  const daysArray = Array.from({ length: totalDays }, (_, i) => i + 1);
  const emptyBoxesBefore = Array.from({ length: startOffset }, (_, i) => i);

  const formatDateRange = (startStr: string, endStr: string) => {
    if (startStr === endStr) {
      return new Date(startStr).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    }
    const s = new Date(startStr).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
    const e = new Date(endStr).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
    return `${s} – ${e}`;
  };

  const agendaEvents = CALENDAR_DATA.filter((event) => {
    const matchesSemester = event.semester === activeTab;
    const matchesCategory =
      currentFilter === "ALL" || event.category === currentFilter;
    if (selectedDateStr) {
      const matchesClickedDate =
        selectedDateStr >= event.startDate && selectedDateStr <= event.endDate;
      return matchesSemester && matchesCategory && matchesClickedDate;
    }
    return matchesSemester && matchesCategory;
  });

  return (
    <div className="min-h-[calc(100dvh-4rem)] bg-[var(--bg-canvas)] p-4 sm:p-6">
      <div className="mx-auto max-w-7xl space-y-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-[var(--border-subtle)] pb-5">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
              Academic Calendar Hub
            </h1>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">
              Click any date cell to filter the timeline feed for specific
              deadlines.
            </p>
          </div>

          <div className="inline-flex rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1 self-start">
            {(["Semester I", "Semester II", "Summer Term"] as const).map(
              (sem) => (
                <button
                  key={sem}
                  type="button"
                  onClick={() => {
                    setActiveTab(sem);
                    setSelectedDateStr(null);
                    if (sem === "Semester II" && currentMonthIdx < 5)
                      setCurrentMonthIdx(6);
                    if (sem === "Semester I" && currentMonthIdx > 5)
                      setCurrentMonthIdx(1);
                  }}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                    activeTab === sem
                      ? "gold-btn"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {sem}
                </button>
              ),
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setCurrentFilter("ALL");
                setSelectedDateStr(null);
              }}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                currentFilter === "ALL" && !selectedDateStr
                  ? "gold-btn"
                  : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--gold-border)]"
              }`}
            >
              All Events
            </button>
            {Object.entries(CATEGORIES).map(([key, value]) => (
              <button
                key={key}
                type="button"
                onClick={() => setCurrentFilter(key)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  currentFilter === key
                    ? "border-[var(--gold-border)] bg-[var(--gold-soft)] text-[var(--text-primary)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
                }`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${value.dot}`} />
                <span>{value.label}</span>
              </button>
            ))}
          </div>

          {selectedDateStr && (
            <div className="inline-flex items-center gap-2 rounded-xl border border-[var(--gold-border)] bg-[var(--gold-soft)] px-3 py-1.5 text-xs text-[var(--gold-solid)]">
              <span>
                Date:{" "}
                <strong>
                  {new Date(selectedDateStr).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })}
                </strong>
              </span>
              <button
                type="button"
                onClick={() => setSelectedDateStr(null)}
                className="cursor-pointer"
              >
                <X size={13} />
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Calendar Grid */}
          <div className="xl:col-span-8 surface-card overflow-hidden">
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-5 py-3.5 bg-[var(--bg-elevated)]/40">
              <h2 className="text-sm font-bold text-[var(--text-primary)]">
                {activeMonthConfig.name}
              </h2>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={currentMonthIdx === 0}
                  onClick={() => setCurrentMonthIdx((prev) => prev - 1)}
                  className="p-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] disabled:opacity-30 hover:border-[var(--gold-border)] cursor-pointer"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  disabled={currentMonthIdx === MONTHS_MAP.length - 1}
                  onClick={() => setCurrentMonthIdx((prev) => prev + 1)}
                  className="p-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] disabled:opacity-30 hover:border-[var(--gold-border)] cursor-pointer"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-7 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 text-center text-[10px] font-bold tracking-wider text-[var(--text-muted)] py-2.5 uppercase">
              <div>Sun</div>
              <div>Mon</div>
              <div>Tue</div>
              <div>Wed</div>
              <div>Thu</div>
              <div>Fri</div>
              <div>Sat</div>
            </div>

            <div className="grid grid-cols-7 gap-px bg-[var(--border-subtle)]">
              {emptyBoxesBefore.map((val) => (
                <div
                  key={`empty-${val}`}
                  className="min-h-[100px] bg-[var(--bg-canvas)]/60"
                />
              ))}

              {daysArray.map((day) => {
                const dateStr = `${activeMonthConfig.y}-${String(activeMonthConfig.m + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
                const isSelected = selectedDateStr === dateStr;

                const dayEvents = CALENDAR_DATA.filter((e) => {
                  const matchesRange =
                    dateStr >= e.startDate && dateStr <= e.endDate;
                  const matchesFilter =
                    currentFilter === "ALL" || e.category === currentFilter;
                  return matchesRange && matchesFilter;
                });

                return (
                  <div
                    key={`day-${day}`}
                    onClick={() => setSelectedDateStr(dateStr)}
                    className={`min-h-[100px] bg-[var(--bg-surface)] p-1.5 flex flex-col justify-between hover:bg-[var(--bg-elevated)]/60 transition-colors cursor-pointer ${
                      isSelected
                        ? "ring-2 ring-[var(--gold-solid)] ring-inset bg-[var(--gold-soft)]"
                        : ""
                    }`}
                  >
                    <span
                      className={`font-mono text-xs font-bold ${
                        isSelected
                          ? "text-[var(--gold-solid)]"
                          : "text-[var(--text-muted)]"
                      }`}
                    >
                      {day}
                    </span>

                    <div className="flex-1 space-y-1 mt-1 overflow-hidden">
                      {dayEvents.map((ev) => (
                        <div
                          key={ev.id}
                          className={`px-1 py-0.5 rounded text-[9px] font-semibold border truncate leading-tight ${CATEGORIES[ev.category].bg}`}
                        >
                          {ev.subject}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Agenda Timeline */}
          <div className="xl:col-span-4 surface-card overflow-hidden flex flex-col sticky top-20">
            <div className="p-4 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/40">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-[var(--text-primary)]">
                  Agenda Timeline Feed
                </h3>
                {selectedDateStr && (
                  <button
                    type="button"
                    onClick={() => setSelectedDateStr(null)}
                    className="text-[11px] font-semibold text-[var(--gold-solid)] hover:underline cursor-pointer"
                  >
                    Show Full Term
                  </button>
                )}
              </div>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">
                {selectedDateStr
                  ? "Filtered to selected day"
                  : `Showing ${activeTab} schedule`}
              </p>
            </div>

            <div className="divide-y divide-[var(--border-subtle)] max-h-[640px] overflow-y-auto">
              {agendaEvents.length === 0 ? (
                <div className="p-12 text-center text-[var(--text-muted)] text-xs">
                  No active events match these filters.
                </div>
              ) : (
                agendaEvents.map((item) => {
                  const design = CATEGORIES[item.category];
                  return (
                    <div
                      key={item.id}
                      className="p-4 hover:bg-[var(--bg-elevated)]/40 transition-colors flex items-start gap-3"
                    >
                      <span
                        className={`mt-1.5 h-2 w-2 rounded-full shrink-0 ${design.dot}`}
                      />
                      <div className="space-y-0.5 flex-1">
                        <h4 className="text-xs font-semibold text-[var(--text-primary)] leading-snug">
                          {item.subject}
                        </h4>
                        <p className="font-mono text-[11px] text-[var(--text-secondary)]">
                          {formatDateRange(item.startDate, item.endDate)}
                        </p>
                        {item.audience && (
                          <span className="inline-block border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-muted)] text-[10px] font-semibold px-2 py-0.5 rounded mt-1">
                            {item.audience}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
