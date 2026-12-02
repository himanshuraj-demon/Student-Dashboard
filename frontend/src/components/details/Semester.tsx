"use client";

import {
  ResponsiveContainer,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Area,
  AreaChart,
} from "recharts";
import { TrendingUp, CalendarDays } from "lucide-react";

const semesterData = [
  { sem: "S1", credits: 24 },
  { sem: "S2", credits: 24 },
  { sem: "S3", credits: 22 },
  { sem: "S4", credits: 22 },
  { sem: "S5", credits: 20 },
  { sem: "S6", credits: 20 },
  { sem: "S7", credits: 18 },
  { sem: "S8", credits: 18 },
];

const totalCredits = semesterData.reduce((sum, d) => sum + d.credits, 0);
const avgCredits = (totalCredits / semesterData.length).toFixed(1);
const peakCredits = Math.max(...semesterData.map((d) => d.credits));
const latestCredits = semesterData[semesterData.length - 1].credits;

const stats = [
  { label: "Total credits", value: totalCredits, sub: "Across all semesters" },
  { label: "Average / sem", value: avgCredits, sub: "Per semester" },
  { label: "Peak", value: peakCredits, sub: "S1 & S2" },
  { label: "Latest", value: latestCredits, sub: "S7 & S8" },
];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs shadow-lg">
        <p className="font-mono font-bold text-[var(--gold-solid)]">{label}</p>
        <p className="text-[var(--text-primary)]">
          {payload[0].value} credits
        </p>
      </div>
    );
  }
  return null;
};

export default function SemesterTrendChart() {
  return (
    <div className="surface-card p-5 sm:p-6">
      <div className="mb-6 flex items-start justify-between">
        <div>
          <div className="mb-1 flex items-center gap-2">
            <TrendingUp size={17} className="text-[var(--gold-solid)]" />
            <h2 className="text-base font-bold text-[var(--text-primary)]">
              Semester Credit Trend
            </h2>
          </div>
          <p className="text-xs text-[var(--text-secondary)]">
            Credits earned across 8 semesters
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--gold-border)] bg-[var(--gold-soft)] px-3 py-1 text-xs font-semibold text-[var(--gold-solid)]">
          <CalendarDays size={12} />8 semesters
        </span>
      </div>

      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 px-4 py-3"
          >
            <p className="text-[11px] text-[var(--text-muted)]">{s.label}</p>
            <p className="mt-1 font-mono text-xl font-bold text-[var(--text-primary)]">
              {s.value}
            </p>
            <p className="mt-0.5 text-[11px] text-[var(--text-secondary)]">
              {s.sub}
            </p>
          </div>
        ))}
      </div>

      <ResponsiveContainer width="100%" height={230}>
        <AreaChart
          data={semesterData}
          margin={{ top: 6, right: 6, left: -16, bottom: 0 }}
        >
          <defs>
            <linearGradient id="creditGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#dfb654" stopOpacity={0.28} />
              <stop offset="100%" stopColor="#dfb654" stopOpacity={0.01} />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="var(--border-subtle)"
            vertical={false}
          />
          <XAxis
            dataKey="sem"
            tick={{ fontSize: 12, fill: "var(--text-muted)" }}
            axisLine={false}
            tickLine={false}
            dy={8}
          />
          <YAxis
            domain={[12, 28]}
            tick={{ fontSize: 12, fill: "var(--text-muted)" }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `${v} cr`}
            tickCount={5}
          />
          <Tooltip
            content={<CustomTooltip />}
            cursor={{
              stroke: "var(--gold-solid)",
              strokeWidth: 1,
              strokeDasharray: "4 4",
            }}
          />
          <Area
            type="monotone"
            dataKey="credits"
            stroke="#dfb654"
            strokeWidth={2.5}
            fill="url(#creditGradient)"
            dot={{ r: 4, fill: "#dfb654", strokeWidth: 2, stroke: "var(--bg-surface)" }}
            activeDot={{
              r: 6,
              fill: "#dfb654",
              strokeWidth: 2,
              stroke: "var(--bg-surface)",
            }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
