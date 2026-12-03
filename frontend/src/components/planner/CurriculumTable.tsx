"use client";

type Semester = {
  semester: number;
  credits: number;
  courses: {
    code: string;
    title: string;
    credits: number;
    category?: string;
  }[];
};

const CATEGORY_STYLES: Record<
  string,
  { bg: string; text: string; dot: string }
> = {
  core: {
    bg: "bg-sky-500/10 border border-sky-500/20",
    text: "text-sky-500",
    dot: "bg-sky-500",
  },
  elective: {
    bg: "bg-[var(--gold-soft)] border border-[var(--gold-border)]",
    text: "text-[var(--gold-solid)]",
    dot: "bg-[var(--gold-solid)]",
  },
  lab: {
    bg: "bg-emerald-500/10 border border-emerald-500/20",
    text: "text-emerald-500",
    dot: "bg-emerald-500",
  },
  project: {
    bg: "bg-violet-500/10 border border-violet-500/20",
    text: "text-violet-400",
    dot: "bg-violet-400",
  },
  default: {
    bg: "bg-[var(--bg-elevated)] border border-[var(--border-subtle)]",
    text: "text-[var(--gold-solid)]",
    dot: "bg-[var(--text-muted)]",
  },
};

function getCategoryStyle(category?: string) {
  const key = category?.toLowerCase() as keyof typeof CATEGORY_STYLES;
  return CATEGORY_STYLES[key] ?? CATEGORY_STYLES.default;
}

const SEM_ACCENTS = [
  "border-l-[var(--gold-solid)]",
  "border-l-sky-500",
  "border-l-emerald-500",
  "border-l-amber-500",
  "border-l-rose-500",
  "border-l-violet-500",
  "border-l-cyan-500",
  "border-l-teal-500",
];

function DesktopTable({ curriculum }: { curriculum: Semester[] }) {
  const maxCourses = Math.max(...curriculum.map((s) => s.courses.length), 1);
  const cols = Math.min(maxCourses, 8);

  return (
    <div className="hidden md:block surface-card overflow-x-auto">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-muted)]">
            <th className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wider whitespace-nowrap w-24">
              Semester
            </th>
            {[...Array(cols)].map((_, i) => (
              <th
                key={i}
                className="text-left px-3 py-3 font-semibold text-xs uppercase tracking-wider"
              >
                Course {i + 1}
              </th>
            ))}
            <th className="text-center px-4 py-3 font-semibold text-xs uppercase tracking-wider whitespace-nowrap w-20">
              Credits
            </th>
          </tr>
        </thead>
        <tbody>
          {curriculum.map((sem, semIdx) => {
            const accent = SEM_ACCENTS[semIdx % SEM_ACCENTS.length];
            return (
              <tr
                key={sem.semester}
                className={`border-b border-[var(--border-subtle)] border-l-4 ${accent} hover:bg-[var(--bg-elevated)]/40 transition-colors`}
              >
                <td className="px-4 py-3 align-top">
                  <div className="flex flex-col items-start gap-0.5">
                    <span className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-widest">
                      Sem
                    </span>
                    <span className="font-mono text-2xl font-bold text-[var(--text-primary)] leading-none">
                      {sem.semester}
                    </span>
                  </div>
                </td>

                {[...Array(cols)].map((_, i) => {
                  const course = sem.courses[i];
                  if (!course) return <td key={i} className="px-3 py-3" />;
                  const style = getCategoryStyle(course.category);
                  return (
                    <td key={i} className="px-2 py-2.5 align-top">
                      <div
                        className={`rounded-xl p-2.5 h-full flex flex-col gap-1 ${style.bg}`}
                      >
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`w-1.5 h-1.5 rounded-full shrink-0 ${style.dot}`}
                          />
                          <span
                            className={`text-xs font-mono font-bold ${style.text}`}
                          >
                            {course.code}
                          </span>
                        </div>
                        <p className="text-xs font-medium text-[var(--text-primary)] leading-snug line-clamp-2">
                          {course.title}
                        </p>
                        <span className="font-mono text-[10px] font-bold text-[var(--text-muted)] mt-auto">
                          {course.credits} cr
                        </span>
                      </div>
                    </td>
                  );
                })}

                <td className="px-4 py-3 align-top text-center">
                  <div className="inline-flex flex-col items-center justify-center w-11 h-11 rounded-full border border-[var(--gold-border)] bg-[var(--gold-soft)] text-[var(--gold-solid)] mx-auto">
                    <span className="font-mono text-sm font-bold leading-none">
                      {sem.credits}
                    </span>
                    <span className="text-[9px] font-semibold leading-none mt-0.5">
                      cr
                    </span>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
        <tfoot>
          <tr className="bg-[var(--bg-elevated)] border-t border-[var(--border-subtle)]">
            <td
              colSpan={cols + 1}
              className="px-4 py-3 text-right text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider"
            >
              Total Programme Credits
            </td>
            <td className="px-4 py-3 text-center">
              <span className="font-mono font-bold text-lg gold-text">
                {curriculum.reduce((s, sem) => s + sem.credits, 0)}
              </span>
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

function MobileCards({ curriculum }: { curriculum: Semester[] }) {
  return (
    <div className="md:hidden flex flex-col gap-4">
      {curriculum.map((sem, semIdx) => {
        const accent = SEM_ACCENTS[semIdx % SEM_ACCENTS.length];
        return (
          <div
            key={sem.semester}
            className={`surface-card overflow-hidden border-l-4 ${accent}`}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-widest">
                  Semester
                </span>
                <span className="font-mono text-xs font-bold text-[var(--text-primary)]">
                  {sem.semester}
                </span>
              </div>
              <div className="flex items-center gap-1 rounded-full border border-[var(--gold-border)] bg-[var(--gold-soft)] text-[var(--gold-solid)] px-3 py-0.5">
                <span className="font-mono text-[9px] font-bold">
                  {sem.credits}
                </span>
                <span className="text-[10px] font-semibold">cr</span>
              </div>
            </div>

            <div className="p-3 grid grid-cols-1 gap-2">
              {sem.courses.map((course) => {
                const style = getCategoryStyle(course.category);
                return (
                  <div
                    key={course.code+Math.random}
                    className={`flex items-start gap-3 rounded-xl p-3 ${style.bg}`}
                  >
                    <span
                      className={`mt-1 w-2 h-2 rounded-full shrink-0 ${style.dot}`}
                    />
                    <div className="flex-1 min-w-0">
                      <div className={`text-[9px] font-mono font-bold ${style.text}`}>
                        {course.code}
                      </div>
                      <div className="text-xs font-medium text-[var(--text-primary)] mt-0.5 leading-snug">
                        {course.title}
                      </div>
                    </div>
                    <span className="font-mono text-xs font-bold text-[var(--text-muted)] shrink-0 mt-0.5">
                      {course.credits} cr
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}

      <div className="surface-card flex items-center justify-between px-5 py-4">
        <span className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">
          Total Credits
        </span>
        <span className="font-mono text-xl font-bold gold-text">
          {curriculum.reduce((s, sem) => s + sem.credits, 0)}
        </span>
      </div>
    </div>
  );
}

export default function CurriculumTable({
  curriculum,
}: {
  curriculum: Semester[];
}) {
  return (
    <div>
      <DesktopTable curriculum={curriculum} />
      <MobileCards curriculum={curriculum} />
    </div>
  );
}
