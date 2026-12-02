"use client";

import { useTheme } from "./ThemeContext";
import { Sun, Moon } from "lucide-react";

export function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  if (compact) {
    return (
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={`Switch to ${isDark ? "white" : "pure dark"} mode`}
        title={`Switch to ${isDark ? "White" : "Pure Dark"} mode`}
        className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] transition-all hover:border-[var(--gold-border)] hover:text-[var(--gold-solid)] cursor-pointer"
      >
        {isDark ? <Sun size={16} /> : <Moon size={16} />}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? "white" : "pure dark"} mode`}
      className="inline-flex items-center gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] transition-all hover:border-[var(--gold-border)] cursor-pointer"
    >
      <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[var(--gold-soft)] text-[var(--gold-solid)]">
        {isDark ? <Moon size={13} /> : <Sun size={13} />}
      </span>
      <span>{isDark ? "Pure Dark" : "Pure White"}</span>
      <span className="text-[10px] text-[var(--text-muted)]">· Switch</span>
    </button>
  );
}
