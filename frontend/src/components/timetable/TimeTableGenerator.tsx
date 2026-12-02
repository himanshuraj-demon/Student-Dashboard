"use client";

import React, { useMemo, useState, useRef, useCallback } from "react";
import { toPng } from "html-to-image";
import {
  type SlotRow,
  type CourseEntry,
  type EventColor,
  type ResolvedEvent,
  type EventCardProps,
} from "../../../constants/timetabletypes";
import { SlSizeFullscreen } from "react-icons/sl";
import { FaPlus, FaDownload } from "react-icons/fa";
import { IoClose } from "react-icons/io5";

const SLOT_ROWS: SlotRow[] = [
  { Slot: "8:30 - 9:50", M: "A1", T: "B1", W: "A2", Th: "C2", F: "B2" },
  { Slot: "10:00 - 11:20", M: "C1", T: "D1", W: "E1", Th: "D2", F: "E2" },
  { Slot: "11:30 - 12:50", M: "F1", T: "G1", W: "H2", Th: "F2", F: "G2" },
  { Slot: "13:00 - 14:00", M: "T1", T: "T2", W: "T3", Th: "O1", F: "O2" },
  { Slot: "14:00 - 15:20", M: "I1", T: "J1", W: "I2", Th: "K2", F: "J2" },
  { Slot: "15:30 - 16:50", M: "K1", T: "L1", W: "M1", Th: "L2", F: "M2" },
  { Slot: "17:00 - 18:20", M: "H1", T: "N1", W: "P1", Th: "N2", F: "P2" },
];

const DAY_KEYS: (keyof Omit<SlotRow, "Slot">)[] = ["M", "T", "W", "Th", "F"];
const DAY_LABELS: Record<string, string> = {
  M: "Mon",
  T: "Tue",
  W: "Wed",
  Th: "Thu",
  F: "Fri",
};
const COLOR_CYCLE: EventColor[] = [
  "amber",
  "blue",
  "green",
  "purple",
  "pink",
  "amber",
  "blue",
  "green",
  "purple",
  "pink",
];
const COLOR_STYLES: Record<
  EventColor,
  { card: string; time: string; title: string }
> = {
  blue: {
    card: "bg-sky-500/10 border border-sky-500/30",
    time: "text-sky-500",
    title: "text-[var(--text-primary)]",
  },
  purple: {
    card: "bg-violet-500/10 border border-violet-500/30",
    time: "text-violet-400",
    title: "text-[var(--text-primary)]",
  },
  green: {
    card: "bg-emerald-500/10 border border-emerald-500/30",
    time: "text-emerald-500",
    title: "text-[var(--text-primary)]",
  },
  pink: {
    card: "bg-pink-500/10 border border-pink-500/30",
    time: "text-pink-400",
    title: "text-[var(--text-primary)]",
  },
  amber: {
    card: "bg-[var(--gold-soft)] border border-[var(--gold-border)]",
    time: "text-[var(--gold-solid)]",
    title: "text-[var(--text-primary)]",
  },
  red: {
    card: "bg-rose-500/20 border border-rose-500/50",
    time: "text-rose-400",
    title: "text-rose-200",
  },
};

function parseTime(t: string): number {
  const [h, m] = t.trim().split(":").map(Number);
  return h + (m || 0) / 60;
}
function parseSlot(slot: string): { start: number; end: number } {
  const [s, e] = slot.split("-");
  return { start: parseTime(s), end: parseTime(e) };
}
function formatDecimalHour(h: number): string {
  const hh = Math.floor(h);
  const mm = Math.round((h - hh) * 60);
  const ap = hh >= 12 ? "PM" : "AM";
  const d = hh > 12 ? hh - 12 : hh === 0 ? 12 : hh;
  return mm === 0 ? `${d} ${ap}` : `${d}:${String(mm).padStart(2, "0")} ${ap}`;
}

function extractRoom(raw: string): string {
  const cleaned = raw.replace(/\n/g, " ").trim();
  const match = cleaned.match(/\(([^)]+)\)/);
  return match ? match[1].split(",")[0].trim() : "";
}

function buildSlotMap(courses: CourseEntry[]) {
  const slotMap = new Map<string, ResolvedEvent[]>();
  let colorIdx = 0;

  courses.forEach((course) => {
    if (!course["Course Name"]) return;
    const color = COLOR_CYCLE[colorIdx % COLOR_CYCLE.length];
    colorIdx++;

    const process = (raw: string, type: "Lecture" | "Lab" | "Tutorial") => {
      const blocks: string[] = [];
      let currentBlock = "";
      let parenDepth = 0;
      let hasClosedParenInBlock = false;

      for (let i = 0; i < raw.length; i++) {
        const char = raw[i];
        if (char === "(") {
          parenDepth++;
          currentBlock += char;
        } else if (char === ")") {
          parenDepth = Math.max(0, parenDepth - 1);
          if (parenDepth === 0) hasClosedParenInBlock = true;
          currentBlock += char;
        } else if (parenDepth === 0) {
          if (char === ",") {
            if (hasClosedParenInBlock) {
              if (currentBlock.trim()) blocks.push(currentBlock.trim());
              currentBlock = "";
              hasClosedParenInBlock = false;
            } else {
              currentBlock += char;
            }
          } else if (char === "\n") {
            let nextNonWhitespace = "";
            for (let j = i + 1; j < raw.length; j++) {
              if (raw[j] && !/\s/.test(raw[j])) {
                nextNonWhitespace = raw[j];
                break;
              }
            }
            if (nextNonWhitespace === "(") {
              currentBlock += char;
            } else {
              if (currentBlock.trim()) blocks.push(currentBlock.trim());
              currentBlock = "";
              hasClosedParenInBlock = false;
            }
          } else {
            currentBlock += char;
          }
        } else {
          currentBlock += char;
        }
      }
      if (currentBlock.trim()) blocks.push(currentBlock.trim());

      blocks.forEach((block) => {
        const room = extractRoom(block);
        const codes = block
          .split(/\n|\(/)[0]
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean);

        codes.forEach((code) => {
          const event: ResolvedEvent = {
            courseCode: course["Course Code"],
            courseName: course["Course Name"]!,
            slotCode: code,
            type,
            room,
            color,
          };

          if (!slotMap.has(code)) slotMap.set(code, []);
          slotMap.get(code)!.push(event);
        });
      });
    };

    if (course.Lecture) process(course.Lecture, "Lecture");
    if (course.Lab) process(course.Lab, "Lab");
    if (course.Tutorial) process(course.Tutorial, "Tutorial");
  });

  return slotMap;
}

const EventCard: React.FC<EventCardProps> = ({
  event,
  slotTime,
  topPx,
  heightPx,
}) => {
  const { card, time, title } = COLOR_STYLES[event.color];
  const { start, end } = parseSlot(slotTime);

  return (
    <div
      className={`absolute left-1 right-1 rounded-xl px-2.5 py-2 overflow-hidden transition-all ${card} m-1`}
      style={{ top: topPx, height: heightPx + 3 }}
    >
      <p className={`text-[9px] font-mono font-semibold mb-0.5 ${time}`}>
        {formatDecimalHour(start)} – {formatDecimalHour(end)}
      </p>
      <p
        className={`md:text-xs text-[10px] font-bold leading-snug line-clamp-2 ${title}`}
      >
        {event.courseName}
      </p>
      <p className="text-[9px] mt-0.5 text-[var(--text-secondary)] truncate">
        {event.courseCode}
        {event.room ? ` · ${event.room}` : ""} ·{" "}
        <span className="italic">{event.type}</span>
      </p>
    </div>
  );
};

type TimeTableProp = {
  courses: CourseEntry[];
  setAdding: React.Dispatch<React.SetStateAction<boolean>>;
};

const TimeTableGenerator: React.FC<TimeTableProp> = ({
  courses,
  setAdding,
}) => {
  const slotMap = useMemo(() => buildSlotMap(courses), [courses]);
  const conflicts = [...slotMap.entries()].filter(
    ([, events]) => events.length > 1,
  );
  const totalCredits = useMemo(() => {
    return courses.reduce((sum, c) => sum + (c.Credits ?? 3), 0);
  }, [courses]);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const printRef = useRef<HTMLDivElement>(null);

  const handleFullscreen = useCallback(() => setIsFullscreen(true), []);
  const handleCloseFullscreen = useCallback(() => setIsFullscreen(false), []);

  const downloadPNG = async () => {
    const node = document.getElementById("timetable");
    if (!node) return;
    node.classList.add("export-mode");
    try {
      const dataUrl = await toPng(node, {
        cacheBust: true,
        pixelRatio: 4,
        width: node.scrollWidth,
        height: node.scrollHeight,
      });
      const link = document.createElement("a");
      link.download = "timetable.png";
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error(error);
    } finally {
      node.classList.remove("export-mode");
    }
  };

  const downloadPDF = async () => {
    const node = document.getElementById("timetable");
    if (!node) return;
    const { default: jsPDF } = await import("jspdf");
    node.classList.add("export-mode");
    try {
      const dataUrl = await toPng(node, {
        cacheBust: true,
        pixelRatio: 2,
        width: node.scrollWidth,
        height: node.scrollHeight,
      });

      const pdf = new jsPDF({
        orientation: "landscape",
        unit: "mm",
        format: "a4",
      });

      const img = new Image();
      img.onload = () => {
        const pageWidth = pdf.internal.pageSize.getWidth();
        const pageHeight = pdf.internal.pageSize.getHeight();
        const imgWidth = pageWidth;
        const imgHeight = (img.height * imgWidth) / img.width;
        const y = Math.max(0, (pageHeight - imgHeight) / 2);
        pdf.addImage(dataUrl, "PNG", 0, y, imgWidth, imgHeight);
        pdf.save("timetable.pdf");
      };
      img.src = dataUrl;
    } catch (error) {
      console.error(error);
    } finally {
      node.classList.remove("export-mode");
    }
  };

  const firstStart = parseSlot(SLOT_ROWS[0].Slot).start;
  const lastEnd = parseSlot(SLOT_ROWS[SLOT_ROWS.length - 1].Slot).end;
  const PX_PER_HOUR = 70;
  const totalHeight = (lastEnd - firstStart) * PX_PER_HOUR;

  const topFor = (slot: string) =>
    (parseSlot(slot).start - firstStart) * PX_PER_HOUR;
  const heightFor = (slot: string) =>
    (parseSlot(slot).end - parseSlot(slot).start) * PX_PER_HOUR - 4;

  return (
    <div
      className={
        isFullscreen
          ? "fixed inset-0 z-50 bg-[var(--bg-canvas)] flex flex-col p-4"
          : "space-y-4"
      }
    >
      {!isFullscreen ? (
        <div className="flex justify-between items-center flex-wrap gap-3">
          <button
            type="button"
            className="gold-btn inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold cursor-pointer"
            onClick={() => setAdding(true)}
          >
            <FaPlus size={12} /> Add Courses
          </button>
          <div className="flex items-center gap-2.5">
            <span className="rounded-xl border border-[var(--gold-border)] bg-[var(--gold-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--gold-solid)]">
              Total Credits:{" "}
              <span className="font-mono font-bold">{totalCredits}</span>
            </span>
            <button
              type="button"
              onClick={handleFullscreen}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--gold-border)] cursor-pointer"
            >
              <SlSizeFullscreen size={12} />
              Fullscreen &amp; Export
            </button>
          </div>
        </div>
      ) : (
        <div className="flex justify-between items-center pb-3 shrink-0">
          <span className="rounded-xl border border-[var(--gold-border)] bg-[var(--gold-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--gold-solid)]">
            Total Credits:{" "}
            <span className="font-mono font-bold">{totalCredits}</span>
          </span>
          <button
            type="button"
            onClick={handleCloseFullscreen}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] cursor-pointer"
          >
            <IoClose size={18} />
            Close
          </button>
        </div>
      )}

      {courses.length === 0 && (
        <div className="rounded-xl border border-rose-500/25 bg-rose-500/10 px-4 py-3 text-xs font-semibold text-rose-500">
          No courses selected yet. Click &quot;Add Courses&quot; to build your
          schedule.
        </div>
      )}

      {conflicts.length > 0 && (
        <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-rose-400">
          <p className="text-xs font-bold mb-0.5">
            Slot Conflicts Detected (Highlighted in Red)
          </p>
          <p className="text-xs leading-relaxed">
            {conflicts.map(([slot, events], i) => (
              <span key={slot}>
                {i > 0 && <span className="mx-1 opacity-40">·</span>}
                <strong>{slot}</strong>:{" "}
                {events.map((e) => `${e.courseCode} (${e.type})`).join(" ↔ ")}
              </span>
            ))}
          </p>
        </div>
      )}

      <div
        ref={printRef}
        className={isFullscreen ? "flex-1 overflow-auto w-full" : ""}
        id="timetable"
      >
        <div className="surface-card overflow-hidden">
          <div className="flex overflow-x-auto">
            {/* Time Column */}
            <div className="shrink-0 w-16 border-r border-[var(--border-subtle)] sticky left-0 bg-[var(--bg-surface)] z-20">
              <div className="h-11 border-b border-[var(--border-subtle)]" />
              <div className="relative" style={{ height: totalHeight }}>
                {SLOT_ROWS.map((row) => (
                  <div
                    key={row.Slot}
                    className="absolute right-2 flex items-center"
                    style={{ top: topFor(row.Slot) - 8 }}
                  >
                    <span className="font-mono text-[10px] font-medium text-[var(--text-muted)] whitespace-nowrap mt-5">
                      {row.Slot.split("-")[0].trim()}
                    </span>
                  </div>
                ))}
                {SLOT_ROWS.map((row) => (
                  <div
                    key={`line-${row.Slot}`}
                    className="absolute left-0 right-0 border-b border-[var(--border-subtle)]/60"
                    style={{ top: topFor(row.Slot) }}
                  />
                ))}
              </div>
            </div>

            {/* Day Columns */}
            <div className="flex flex-1 min-w-[750px]">
              {DAY_KEYS.map((dayKey) => (
                <div
                  key={dayKey}
                  className="flex-1 border-r border-[var(--border-subtle)] last:border-r-0"
                >
                  <div className="h-11 flex items-center justify-center border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/40">
                    <span className="text-xs font-bold uppercase tracking-widest text-[var(--text-primary)]">
                      {DAY_LABELS[dayKey]}
                    </span>
                  </div>
                  <div
                    className="relative bg-[var(--bg-surface)]"
                    style={{ height: totalHeight + 10 }}
                  >
                    {SLOT_ROWS.map((row) => (
                      <div
                        key={row.Slot}
                        style={{ top: topFor(row.Slot) }}
                        className="absolute left-0 right-0 border-b border-[var(--border-subtle)]/60"
                      />
                    ))}
                    {SLOT_ROWS.map((row) => {
                      const slotCode = row[dayKey];
                      const events = slotMap.get(slotCode);
                      if (!events?.length) return null;
                      const cardEvent =
                        events.length > 1
                          ? { ...events[0], color: "red" as EventColor }
                          : events[0];
                      return (
                        <EventCard
                          key={row.Slot}
                          event={cardEvent}
                          slotTime={row.Slot}
                          topPx={topFor(row.Slot)}
                          heightPx={heightFor(row.Slot)}
                        />
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {isFullscreen && (
        <div className="flex justify-center gap-4 pt-3 shrink-0 border-t border-[var(--border-subtle)]">
          <button
            type="button"
            onClick={downloadPNG}
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-5 py-2.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--gold-border)] cursor-pointer"
          >
            <FaDownload size={14} />
            Download PNG
          </button>
          <button
            type="button"
            onClick={downloadPDF}
            className="gold-btn inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold cursor-pointer"
          >
            <FaDownload size={14} />
            Download PDF
          </button>
        </div>
      )}
    </div>
  );
};

export default TimeTableGenerator;
