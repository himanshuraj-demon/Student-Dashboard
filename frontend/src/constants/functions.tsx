import type { Course, CourseType } from "../types/course";
import { CATEGORY_COLORS } from "../types/course";
import { type JSX } from "react/jsx-runtime";

export function CourseRow({
  course,
  type,
  query,
}: {
  course: Course;
  type: CourseType;
  query?: string;
}): JSX.Element {
  const c = CATEGORY_COLORS[type] || CATEGORY_COLORS.core;

  const highlight = (text: string): string | JSX.Element => {
    if (!query) return text;

    const idx = text.toLowerCase().indexOf(query.toLowerCase());
    if (idx === -1) return text;

    return (
      <>
        {text.slice(0, idx)}
        <mark className="rounded bg-[var(--gold-soft)] px-0.5 text-[var(--gold-solid)]">
          {text.slice(idx, idx + query.length)}
        </mark>
        {text.slice(idx + query.length)}
      </>
    );
  };

  return (
    <li
      className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl ${c.bg} transition-all`}
    >
      <div className="flex items-center gap-3 min-w-0 flex-1">
        <span
          className={`inline-block w-2 h-2 rounded-full shrink-0 ${c.dot}`}
        />
        <span className="text-xs font-mono font-semibold text-[var(--gold-solid)] shrink-0">
          {course.code}
        </span>
        <span className="text-sm font-medium text-[var(--text-primary)] truncate min-w-0">
          {highlight(course.title)}
        </span>
      </div>

      <span className="font-mono text-xs font-semibold text-[var(--text-muted)] shrink-0 ml-2">
        {course.credits} cr
      </span>
    </li>
  );
}
