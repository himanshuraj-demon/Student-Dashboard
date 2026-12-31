import type { CurriculumCohortKey } from "../../constants/semesterplan";
import { CURRICULUM_PLANS } from "../../constants/semesterplan";
import type { CourseKind, GradPlanState, OnlinePlatform } from "../../types/gradPlan";
import { makeId } from "./actions";

const VALID_COHORTS: CurriculumCohortKey[] = [
  "2026_onwards",
  "2025_26",
  "2022_2024",
  "before_2022",
];

const VALID_KINDS: CourseKind[] = ["course", "project", "online", "special", "ext"];
const VALID_PLATS: OnlinePlatform[] = ["nptel", "coursera", "edx", "other"];
const MAX_FILE_BYTES = 2_000_000;

export function sanitizePlan(raw: unknown): GradPlanState | null {
  if (!raw || typeof raw !== "object") return null;
  const obj = raw as Record<string, unknown>;
  const data =
    obj.type === "smartos-gradplan" && obj.plan && typeof obj.plan === "object"
      ? (obj.plan as Record<string, unknown>)
      : obj;

  if (data.v !== 1 || !Array.isArray(data.courses)) return null;

  const cohort: CurriculumCohortKey = VALID_COHORTS.includes(
    data.cohort as CurriculumCohortKey,
  )
    ? (data.cohort as CurriculumCohortKey)
    : "2025_26";

  const validBranches = Object.keys(CURRICULUM_PLANS[cohort]);
  const branch =
    typeof data.branch === "string" && validBranches.includes(data.branch)
      ? data.branch
      : validBranches[0];

  const terms = Array.isArray(data.terms)
    ? Array.from(
        new Set(
          data.terms
            .map(Number)
            .filter((n) => Number.isFinite(n) && n >= 1 && n <= 12.5),
        ),
      ).sort((a, b) => a - b)
    : [1, 2, 3, 4, 5, 6, 7, 8];

  const courses = (data.courses as unknown[])
    .slice(0, 300)
    .map((item) => {
      if (!item || typeof item !== "object") return null;
      const c = item as Record<string, unknown>;
      const code = typeof c.code === "string" ? c.code.slice(0, 24) : "XX XXX";
      const title = typeof c.title === "string" ? c.title.slice(0, 140) : code;
      const cr = Number(c.cr);
      const term = Number(c.term);
      const kind: CourseKind = VALID_KINDS.includes(c.kind as CourseKind)
        ? (c.kind as CourseKind)
        : "course";
      const plat = VALID_PLATS.includes(c.plat as OnlinePlatform)
        ? (c.plat as OnlinePlatform)
        : undefined;
      return {
        id: typeof c.id === "string" && c.id ? c.id : makeId(),
        ph: c.ph === 1 ? (1 as const) : (0 as const),
        code,
        title,
        cr: Number.isFinite(cr) && cr >= 0 && cr <= 20 ? cr : 4,
        term: Number.isFinite(term) && term >= 1 && term <= 12.5 ? term : 1,
        b: typeof c.b === "string" && c.b ? c.b : "x",
        goal: typeof c.goal === "string" && c.goal ? c.goal : undefined,
        kind,
        plat,
        okd: c.okd === 1 ? (1 as const) : undefined,
        grade: typeof c.grade === "string" ? c.grade : undefined,
        fromDB: Boolean(c.fromDB),
      };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const targets: Record<string, number> = {};
  if (data.targets && typeof data.targets === "object") {
    for (const [k, v] of Object.entries(data.targets as Record<string, unknown>)) {
      const n = Number(v);
      if (Number.isFinite(n) && n >= 0 && n <= 200) targets[k] = n;
    }
  }

  const custom = Array.isArray(data.custom)
    ? (data.custom as unknown[])
        .map((cb) => {
          if (!cb || typeof cb !== "object") return null;
          const b = cb as Record<string, unknown>;
          if (typeof b.id !== "string" || typeof b.label !== "string") return null;
          return {
            id: b.id,
            label: b.label.slice(0, 60),
            short: typeof b.short === "string" ? b.short.slice(0, 14) : b.label.slice(0, 12),
            target: Math.max(0, Number(b.target) || 0),
            group: "extra" as const,
          };
        })
        .filter((x): x is NonNullable<typeof x> => x !== null)
    : [];

  const goals = Array.isArray(data.goals)
    ? (data.goals as unknown[])
        .map((g) => {
          if (!g || typeof g !== "object") return null;
          const objG = g as Record<string, unknown>;
          if (typeof objG.id !== "string" || typeof objG.label !== "string") return null;
          return {
            id: objG.id,
            type: objG.type === "honours" ? ("honours" as const) : ("minor" as const),
            label: objG.label,
            minorCode: typeof objG.minorCode === "string" ? objG.minorCode : undefined,
          };
        })
        .filter((x): x is NonNullable<typeof x> => x !== null)
    : [];

  return {
    v: 1,
    name: typeof data.name === "string" && data.name.trim() ? data.name.slice(0, 80) : `${branch} Plan`,
    branch,
    cohort,
    cur: Math.max(1, Math.min(99, Number(data.cur) || 1)),
    terms: terms.length ? terms : [1, 2, 3, 4, 5, 6, 7, 8],
    courses,
    targets,
    custom,
    goals,
    lastSyncedAt: typeof data.lastSyncedAt === "string" ? data.lastSyncedAt : undefined,
    t: Number(data.t) || Date.now(),
  };
}

export function downloadPlanFile(plan: GradPlanState): void {
  const safeName =
    plan.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "grad-plan";
  const payload = JSON.stringify(
    { type: "smartos-gradplan", version: 1, exportedAt: new Date().toISOString(), plan },
    null,
    2,
  );
  const blob = new Blob([payload], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${safeName}.gradplan.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export async function readPlanFile(file: File): Promise<GradPlanState> {
  if (file.size > MAX_FILE_BYTES) {
    throw new Error("File is too large (max 2 MB).");
  }
  const text = await file.text();
  const parsed = JSON.parse(text);
  const clean = sanitizePlan(parsed);
  if (!clean) {
    throw new Error("Invalid graduation plan file format.");
  }
  return clean;
}
