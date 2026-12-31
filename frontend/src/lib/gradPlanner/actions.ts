import { CURRICULUM_PLANS, type CurriculumCohortKey } from "../../constants/semesterplan";
import {
  categoryToBasket,
  creditOf,
  formatCode,
  inferCourseKind,
  lookupCourse,
  normalizeCode,
} from "../../constants/gradRules";
import type {
  BasketColorGroup,
  GradPlanState,
  PlanGoal,
  PlannedCourseEntry,
} from "../../types/gradPlan";

let seq = 0;
export function makeId(prefix = "c"): string {
  seq += 1;
  return `${prefix}_${Date.now().toString(36)}_${seq.toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
}

export function touch(plan: GradPlanState): GradPlanState {
  return { ...plan, t: Date.now() };
}

/** Build a clean empty plan */
export function createEmptyPlan(
  branch: string,
  cohort: CurriculumCohortKey,
  cur = 1,
): GradPlanState {
  return {
    v: 1,
    name: `${branch} Plan`,
    branch,
    cohort,
    cur,
    terms: [1, 2, 3, 4, 5, 6, 7, 8],
    courses: [],
    targets: {},
    custom: [],
    goals: [],
    t: Date.now(),
  };
}

/** Build courses from the official branch roadmap in CURRICULUM_PLANS */
export function buildRoadmapCourses(
  branch: string,
  cohort: CurriculumCohortKey,
): PlannedCourseEntry[] {
  const planByBranch = CURRICULUM_PLANS[cohort];
  const sems = planByBranch?.[branch] ?? Object.values(planByBranch ?? {})[0] ?? [];
  const entries: PlannedCourseEntry[] = [];

  for (const sem of sems) {
    for (const c of sem.courses) {
      const code = formatCode(c.code);
      const isPlaceholder =
        code.includes("XXX") || code.includes("XX:") || c.code.includes("XXX");
      const b = categoryToBasket(c.category, c.code, c.title);
      entries.push({
        id: makeId(),
        ph: isPlaceholder ? 1 : 0,
        code,
        title: c.title,
        cr: c.credits,
        term: sem.semester,
        b,
        kind: inferCourseKind(c.code),
      });
    }
  }
  return entries;
}

/** Create a plan pre-loaded with the official roadmap */
export function createPlanFromRoadmap(
  branch: string,
  cohort: CurriculumCohortKey,
  cur = 1,
): GradPlanState {
  return {
    ...createEmptyPlan(branch, cohort, cur),
    courses: buildRoadmapCourses(branch, cohort),
  };
}

/** Resolve a user branch string to an exact key in CURRICULUM_PLANS[cohort] */
export function resolveBranchForCohort(
  rawBranch: string | undefined,
  cohort: CurriculumCohortKey,
): string {
  const valid = Object.keys(CURRICULUM_PLANS[cohort]);
  const fallback = valid.includes("Computer Science & Engineering")
    ? "Computer Science & Engineering"
    : valid[0];
  if (!rawBranch) return fallback;
  if (valid.includes(rawBranch)) return rawBranch;
  const norm = rawBranch.toLowerCase().replace(/&/g, "and").replace(/\s+/g, " ").trim();
  const match = valid.find(
    (b) => b.toLowerCase().replace(/&/g, "and").replace(/\s+/g, " ").trim() === norm,
  );
  return match ?? fallback;
}

/**
 * Replace/load the official roadmap, resetting the previous plan cleanly.
 * Uses the provided branch (or user's branch / CSE default) and clears old courses,
 * custom baskets, targets, and goals so no stale items remain.
 */
export function loadOfficialRoadmap(
  plan: GradPlanState,
  branch: string,
  cohort: CurriculumCohortKey,
  _keepCompletedFromDB = false,
): GradPlanState {
  const resolvedBranch = resolveBranchForCohort(branch, cohort);
  const roadmap = buildRoadmapCourses(resolvedBranch, cohort);

  return touch({
    v: 1,
    name: `${resolvedBranch} Plan`,
    branch: resolvedBranch,
    cohort,
    cur: plan.cur,
    terms: [1, 2, 3, 4, 5, 6, 7, 8],
    courses: roadmap,
    targets: {},
    custom: [],
    goals: [],
    t: Date.now(),
  });
}

/**
 * Merge semester-wise completed courses fetched from MongoDB into the plan.
 * Each item: { semester: number, courses: [{ code: string, grade: string }] }
 */
export function mergeCompletedFromDB(
  plan: GradPlanState,
  dbSemesters: {
    semester: number;
    courses: { code?: string; courseCode?: string; grade: string }[];
  }[],
  suggestBasket: (entry: Partial<PlannedCourseEntry>) => string,
): GradPlanState {
  if (!dbSemesters.length) return plan;

  const dbTermSet = new Set(dbSemesters.map((s) => s.semester));
  const incomingByCode = new Map<
    string,
    { term: number; grade: string; rawCode: string }
  >();

  for (const sem of dbSemesters) {
    for (const c of sem.courses) {
      const rawCode = (c.code ?? c.courseCode ?? "").trim();
      const norm = normalizeCode(rawCode);
      if (norm) {
        incomingByCode.set(norm, {
          term: sem.semester,
          grade: c.grade || "P",
          rawCode,
        });
      }
    }
  }

  // Helper to match combined roadmap codes like "EE:221/226"
  const findDbMatch = (code: string) => {
    const norm = normalizeCode(code);
    if (incomingByCode.has(norm)) return { key: norm, info: incomingByCode.get(norm)! };
    if (code.includes("/")) {
      const prefix = code.match(/^([A-Za-z]+)/)?.[1]?.toUpperCase() ?? "";
      for (const part of code.split("/")) {
        const cleaned = part.replace(/[^A-Za-z0-9]/g, "").toUpperCase();
        const full = /^[A-Z]/.test(cleaned) ? cleaned : `${prefix}${cleaned}`;
        if (incomingByCode.has(full)) {
          return { key: full, info: incomingByCode.get(full)! };
        }
      }
    }
    return null;
  };

  // Keep non-matching manual/planned courses; update matching ones with grade & term
  const updated: PlannedCourseEntry[] = [];
  const handled = new Set<string>();

  for (const existing of plan.courses) {
    // Drop unfilled placeholders in semesters that now have authoritative DB records
    if (existing.ph === 1 && dbTermSet.has(existing.term)) {
      continue;
    }

    const match = existing.ph !== 1 ? findDbMatch(existing.code) : null;
    if (match) {
      if (handled.has(match.key)) continue;
      handled.add(match.key);
      const meta = lookupCourse(match.info.rawCode);
      updated.push({
        ...existing,
        code: formatCode(match.info.rawCode),
        title: existing.title || meta.title || formatCode(match.info.rawCode),
        cr: existing.cr || creditOf(match.info.rawCode, plan.cohort),
        term: match.info.term,
        grade: match.info.grade,
        fromDB: true,
      });
    } else if (existing.fromDB) {
      // Removed from DB -> drop stale DB entry
      continue;
    } else {
      updated.push(existing);
    }
  }

  // Add DB courses that weren't in the plan yet
  for (const [norm, info] of incomingByCode.entries()) {
    if (handled.has(norm)) continue;
    const meta = lookupCourse(info.rawCode);
    const cr = creditOf(info.rawCode, plan.cohort);
    const kind = inferCourseKind(info.rawCode);
    const b = suggestBasket({ code: info.rawCode, kind });
    updated.push({
      id: makeId("db"),
      ph: 0,
      code: formatCode(info.rawCode),
      title: meta.title || formatCode(info.rawCode),
      cr,
      term: info.term,
      b,
      kind,
      grade: info.grade,
      fromDB: true,
    });
  }

  const maxDbSem = Math.max(...dbSemesters.map((s) => s.semester), 0);
  const terms = Array.from(
    new Set([...plan.terms, ...dbSemesters.map((s) => s.semester)]),
  ).sort((a, b) => a - b);

  return touch({
    ...plan,
    cur: Math.max(plan.cur, maxDbSem + 1),
    terms,
    courses: updated,
    lastSyncedAt: new Date().toISOString(),
  });
}

export function saveCourse(
  plan: GradPlanState,
  entry: Omit<PlannedCourseEntry, "id"> & { id?: string },
): GradPlanState {
  if (entry.id) {
    return touch({
      ...plan,
      courses: plan.courses.map((c) =>
        c.id === entry.id ? { ...c, ...entry, id: c.id } : c,
      ),
    });
  }

  // If adding a real course, replace a matching empty placeholder slot in the same basket/term if present
  const newCourse: PlannedCourseEntry = {
    ...entry,
    id: makeId(),
    ph: entry.ph ?? 0,
  };

  let replaced = false;
  let nextCourses = plan.courses;
  if (newCourse.ph !== 1) {
    const slotIdx = plan.courses.findIndex(
      (c) => c.ph === 1 && c.b === newCourse.b && c.term === newCourse.term,
    );
    if (slotIdx !== -1) {
      nextCourses = plan.courses.map((c, i) => (i === slotIdx ? newCourse : c));
      replaced = true;
    }
  }

  if (!replaced) {
    nextCourses = [...plan.courses, newCourse];
  }

  return touch({
    ...plan,
    courses: nextCourses,
  });
}

export function deleteCourse(plan: GradPlanState, id: string): GradPlanState {
  return touch({
    ...plan,
    courses: plan.courses.filter((c) => c.id !== id),
  });
}

export function moveCourse(
  plan: GradPlanState,
  id: string,
  targetTerm: number,
): GradPlanState {
  return touch({
    ...plan,
    courses: plan.courses.map((c) =>
      c.id === id ? { ...c, term: targetTerm } : c,
    ),
  });
}

export function addSemester(plan: GradPlanState): GradPlanState {
  const regulars = plan.terms.filter((t) => Number.isInteger(t));
  const next = (regulars.length ? Math.max(...regulars) : 8) + 1;
  if (next > 12) return plan;
  return touch({
    ...plan,
    terms: [...plan.terms, next].sort((a, b) => a - b),
  });
}

export function addSummer(plan: GradPlanState, afterYear: number): GradPlanState {
  const term = afterYear * 2 + 0.5;
  if (plan.terms.includes(term)) return plan;
  return touch({
    ...plan,
    terms: [...plan.terms, term].sort((a, b) => a - b),
  });
}

export function dropTerm(plan: GradPlanState, term: number): GradPlanState {
  const hasCourses = plan.courses.some((c) => c.term === term);
  if (hasCourses) return plan;
  return touch({
    ...plan,
    terms: plan.terms.filter((t) => t !== term),
  });
}

export function setBasketTarget(
  plan: GradPlanState,
  basketId: string,
  target: number,
): GradPlanState {
  return touch({
    ...plan,
    targets: { ...plan.targets, [basketId]: Math.max(0, Math.round(target)) },
  });
}

export function addCustomBasket(
  plan: GradPlanState,
  label: string,
  target: number,
  group: BasketColorGroup = "extra",
): GradPlanState {
  const id = makeId("bsk");
  const short = label.trim().slice(0, 12) || "Custom";
  return touch({
    ...plan,
    custom: [...plan.custom, { id, label: label.trim(), short, target, group }],
  });
}

export function dropCustomBasket(plan: GradPlanState, basketId: string): GradPlanState {
  return touch({
    ...plan,
    custom: plan.custom.filter((b) => b.id !== basketId),
    courses: plan.courses.map((c) => (c.b === basketId ? { ...c, b: "x" } : c)),
  });
}

export function addGoal(plan: GradPlanState, goal: PlanGoal): GradPlanState {
  if (plan.goals.some((g) => g.id === goal.id)) return plan;
  return touch({
    ...plan,
    goals: [...plan.goals, goal],
  });
}

export function dropGoal(plan: GradPlanState, goalId: string): GradPlanState {
  return touch({
    ...plan,
    goals: plan.goals.filter((g) => g.id !== goalId),
    courses: plan.courses.map((c) =>
      c.goal === goalId ? { ...c, goal: undefined } : c,
    ),
  });
}
