"use client";

import {
  PieChart,
  Pie,
  Tooltip,
  ResponsiveContainer,
  Cell,
  Sector,
} from "recharts";
import { useState } from "react";
import { PieChart as PieIcon } from "lucide-react";

const COLORS = [
  "#dfb654",
  "#3b82f6",
  "#10b981",
  "#f59e0b",
  "#8b5cf6",
  "#06b6d4",
];

const data = [
  { name: "Core", value: 64 },
  { name: "Electives", value: 24 },
  { name: "HSS", value: 20 },
  { name: "Open Electives", value: 20 },
  { name: "Science + Math", value: 14 },
  { name: "Institute", value: 28 },
];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const renderActiveShape = (props: any) => {
  return (
    <Sector
      {...props}
      outerRadius={props.outerRadius + 8}
      fill={props.fill}
    />
  );
};

export default function CreditBreakdownChart() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const onMouseEnter = (_: unknown, index: number) => setActiveIndex(index);
  const onMouseLeave = () => setActiveIndex(null);

  return (
    <div className="surface-card p-5 sm:p-6">
      <div className="mb-4 flex items-center gap-2.5">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--gold-soft)] text-[var(--gold-solid)]">
          <PieIcon size={17} />
        </span>
        <h2 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
          Credit Distribution
        </h2>
      </div>

      <div className="flex flex-col md:flex-row md:items-center gap-6 justify-center">
        <div className="w-full md:w-1/2 h-[280px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                innerRadius={68}
                outerRadius={96}
                paddingAngle={4}
                activeShape={renderActiveShape}
                onMouseEnter={onMouseEnter}
                onMouseLeave={onMouseLeave}
              >
                {data.map((_, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                    opacity={
                      activeIndex === null || activeIndex === index ? 1 : 0.35
                    }
                    style={{ transition: "opacity 0.25s ease" }}
                  />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-subtle)",
                  borderRadius: "12px",
                  color: "var(--text-primary)",
                  fontSize: "12px",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <ul className="w-full md:w-1/2 flex flex-col gap-2">
          {data.map((item, i) => (
            <li
              key={i}
              className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl border transition-colors cursor-pointer ${
                activeIndex === i
                  ? "border-[var(--gold-border)] bg-[var(--bg-elevated)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-elevated)]/40 hover:bg-[var(--bg-elevated)]"
              }`}
              onMouseEnter={() => setActiveIndex(i)}
              onMouseLeave={onMouseLeave}
            >
              <div className="flex items-center gap-2.5">
                <span
                  className="inline-block w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: COLORS[i % COLORS.length] }}
                />
                <span className="text-xs sm:text-sm font-medium text-[var(--text-primary)]">
                  {item.name}
                </span>
              </div>
              <span className="font-mono text-xs sm:text-sm font-bold text-[var(--text-primary)]">
                {item.value} cr
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
