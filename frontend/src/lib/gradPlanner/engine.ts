import {
  BRANCH_DE_CAPS,
  MINOR_VALIDATION_RULES,
  buildBaseBaskets,
  formatTermLabel,
  normalizeCode,
} from "../../constants/gradRules";
import { MINOR_COURSES } from "../../constants/minors";
import type {
  BasketDefinition,
  BasketProgress,
  GoalProgress,
  GoalRuleStatus,
  GradPlanState,
  PlanCheckIssue,
  PlannedCourseEntry,
  PlanTotals,
  PlanVerdict,
} from "../../types/gradPlan";

const EXTRA_BASKET: BasketDefinition = {
  id: "x",
  label: "Additional Credits (Minor / Honours / Extra)",
  short: "Additional",
  target: 0,
  baseTarget: 0,
  group: "extra",
  max498: 16,
  hint: "Credits over and above your base BTech programme.",
};

export interface GradEngine {
  baskets: BasketDefinition[];
  basketMap: Record<string, BasketDefinition>;
  progress: BasketProgress[];
  progressMap: Record<string, BasketProgress>;
  goals: GoalProgress[];
  checks: PlanCheckIssue[];
  totals: PlanTotals;
  verdict: PlanVerdict;
  termCredits: (term: number) => number;
  termCourses: (term: number) => PlannedCourseEntry[];
  suggestBasket: (entry: Partial<PlannedCourseEntry>) => string;
  asText: () => string;
}

export function createEngine(plan: GradPlanState): GradEngine {
  const baseBaskets = buildBaseBaskets(plan.branch, plan.cohort).map((b) => ({
    ...b,
    target:
      typeof plan.targets[b.id] === "number" && plan.targets[b.id] >= 0
        ? plan.targets[b.id]
        : b.baseTarget,
  }));

  const customBaskets: BasketDefinition[] = plan.custom.map((cb) => ({
    id: cb.id,
    label: cb.label,
    short: cb.short,
    target:
      typeof plan.targets[cb.id] === "number" ? plan.targets[cb.id] : cb.target,
    baseTarget: cb.target,
    group: cb.group,
    isCustom: true,
  }));

  const baskets: BasketDefinition[] = [...baseBaskets, ...customBaskets, EXTRA_BASKET];
  const basketMap: Record<string, BasketDefinition> = {};
  for (const b of baskets) basketMap[b.id] = b;

  // Group courses by basket
  const progress: BasketProgress[] = baskets.map((def) => {
    const courses = plan.courses.filter((c) => c.b === def.id);
    let done = 0;
    let current = 0;
    let planned = 0;
    let slotCredits = 0;

    for (const c of courses) {
      if (c.ph === 1) {
        slotCredits += c.cr;
      } else if (c.term < plan.cur) {
        done += c.cr;
      } else if (c.term === plan.cur) {
        current += c.cr;
      } else {
        planned += c.cr;
      }
    }

    const totalPlaced = done + current + planned + slotCredits;
    const counted = def.target > 0 ? Math.min(totalPlaced, def.target) : totalPlaced;
    const need = def.target > 0 ? Math.max(0, def.target - totalPlaced) : 0;
    const surplus = def.target > 0 ? Math.max(0, totalPlaced - def.target) : 0;

    return { def, done, current, planned, slotCredits, counted, need, surplus, courses };
  });

  const progressMap: Record<string, BasketProgress> = {};
  for (const p of progress) progressMap[p.def.id] = p;

  const termCourses = (term: number) =>
    plan.courses.filter((c) => c.term === term);

  const termCredits = (term: number) =>
    termCourses(term).reduce((sum, c) => sum + c.cr, 0);

  // Totals across base + custom baskets (excluding 'x' from base target)
  const baseProg = progress.filter((p) => p.def.id !== "x");
  const target = baseProg.reduce((sum, p) => sum + p.def.target, 0);
  const done = baseProg.reduce((sum, p) => sum + p.done, 0);
  const current = baseProg.reduce((sum, p) => sum + p.current, 0);
  const planned = baseProg.reduce((sum, p) => sum + p.planned, 0);
  const slotCredits = baseProg.reduce((sum, p) => sum + p.slotCredits, 0);
  const extra = progressMap["x"]
    ? progressMap["x"].done +
      progressMap["x"].current +
      progressMap["x"].planned +
      progressMap["x"].slotCredits
    : 0;

  const realCourses = plan.courses.filter((c) => c.ph !== 1);
  const projectCredits = realCourses
    .filter((c) => c.kind === "project")
    .reduce((s, c) => s + c.cr, 0);
  const extCredits = realCourses
    .filter((c) => c.kind === "ext" || normalizeCode(c.code) === "IN498")
    .reduce((s, c) => s + c.cr, 0);
  const onlineCredits = realCourses
    .filter((c) => c.kind === "online")
    .reduce((s, c) => s + c.cr, 0);

  // Global shared OE credits across all goals
  const sharedOECredits = plan.courses
    .filter((c) => c.b === "oe" && Boolean(c.goal))
    .reduce((s, c) => s + c.cr, 0);

  const totals: PlanTotals = {
    target,
    done,
    current,
    planned,
    slotCredits,
    extra,
    projectCredits,
    extCredits,
    onlineCredits,
    sharedOECredits,
  };

  // Goal evaluations (Honours & Minors)
  const goals: GoalProgress[] = plan.goals.map((goal) => {
    const gCourses = plan.courses.filter((c) => c.goal === goal.id);
    const credits = gCourses.reduce((s, c) => s + c.cr, 0);
    const sharedOE = gCourses
      .filter((c) => c.b === "oe")
      .reduce((s, c) => s + c.cr, 0);
    const rules: GoalRuleStatus[] = [];

    rules.push({
      label: "20 additional credits",
      ok: credits >= 20,
      detail: `${credits} / 20 cr assigned`,
    });

    if (goal.type === "honours") {
      const discProj = gCourses.filter(
        (c) => c.ph !== 1 && c.kind === "project",
      ).length;
      rules.push({
        label: "≥ 1 discipline project course",
        ok: discProj >= 1,
        detail:
          discProj >= 1
            ? `${discProj} project course(s) assigned`
            : "Add a 299/399/499 project in your discipline",
      });
    } else if (goal.minorCode) {
      const rule = MINOR_VALIDATION_RULES[goal.minorCode];
      const realGCourses = gCourses.filter((c) => c.ph !== 1);
      const normSet = new Set(realGCourses.map((c) => normalizeCode(c.code)));
      const waived = new Set(
        (rule?.waiveForBranches?.[plan.branch] ?? []).map(normalizeCode),
      );

      if (rule?.mandatoryCodes?.length) {
        for (const req of rule.mandatoryCodes) {
          if (waived.has(req)) {
            rules.push({
              label: `${req} (waived)`,
              ok: true,
              detail: `Waived for ${plan.branch} majors`,
            });
          } else {
            const has = normSet.has(req);
            rules.push({
              label: `${req} mandatory`,
              ok: has,
              detail: has ? "Included in plan" : "Required for this minor",
            });
          }
        }
      }

      if (rule?.anyOf?.length) {
        for (const group of rule.anyOf) {
          const count = group.codes.filter((c) => normSet.has(c)).length;
          rules.push({
            label: group.label,
            ok: count >= group.minCount,
            detail: `${count} / ${group.minCount} matched`,
          });
        }
      }

      if (rule?.minBasketCredits) {
        const set = new Set(rule.minBasketCredits.codes);
        const cr = realGCourses
          .filter((c) => set.has(normalizeCode(c.code)))
          .reduce((s, c) => s + c.cr, 0);
        rules.push({
          label: `${rule.minBasketCredits.label} (≥ ${rule.minBasketCredits.minCredits} cr)`,
          ok: cr >= rule.minBasketCredits.minCredits,
          detail: `${cr} / ${rule.minBasketCredits.minCredits} cr`,
        });
      }

      if (rule?.minThemes) {
        const themes = new Set<string>();
        for (const c of realGCourses) {
          const match = MINOR_COURSES.find(
            (mc) =>
              mc.minorCode === goal.minorCode &&
              normalizeCode(mc.courseCode) === normalizeCode(c.code) &&
              mc.thematicArea,
          );
          if (match?.thematicArea) themes.add(match.thematicArea);
        }
        rules.push({
          label: `≥ ${rule.minThemes} thematic areas`,
          ok: themes.size >= rule.minThemes,
          detail:
            themes.size > 0
              ? `${themes.size} covered: ${[...themes].join(", ")}`
              : "Pick courses from at least 2 thematic areas",
        });
      }

      if (rule?.projectMaxCount !== undefined) {
        const pc = realGCourses.filter((c) => c.kind === "project").length;
        rules.push({
          label: `Project courses ≤ ${rule.projectMaxCount}`,
          ok: pc <= rule.projectMaxCount,
          detail: `${pc} / ${rule.projectMaxCount} used`,
        });
      }

      if (rule?.projectMaxCredits !== undefined) {
        const pcr = realGCourses
          .filter((c) => c.kind === "project")
          .reduce((s, c) => s + c.cr, 0);
        rules.push({
          label: `Project credits ≤ ${rule.projectMaxCredits} cr`,
          ok: pcr <= rule.projectMaxCredits,
          detail: `${pcr} / ${rule.projectMaxCredits} cr used`,
        });
      }

      if (rule?.nptelOnly) {
        const badOnline = realGCourses.filter(
          (c) => c.kind === "online" && c.plat && c.plat !== "nptel" && !c.okd,
        );
        rules.push({
          label: "Only Swayam-NPTEL online allowed",
          ok: badOnline.length === 0,
          detail:
            badOnline.length === 0
              ? "OK"
              : `${badOnline.length} non-NPTEL course(s) flagged`,
        });
      }

      if (rule?.nptelMaxCredits !== undefined) {
        const nptelCr = realGCourses
          .filter((c) => c.kind === "online")
          .reduce((s, c) => s + c.cr, 0);
        rules.push({
          label: `Online credits ≤ ${rule.nptelMaxCredits} cr`,
          ok: nptelCr <= rule.nptelMaxCredits,
          detail: `${nptelCr} / ${rule.nptelMaxCredits} cr`,
        });
      }
    }

    const complete = rules.every((r) => r.ok);
    return { goal, credits, target: 20, sharedOE, courses: gCourses, rules, complete };
  });

  // Live validation checks (Advisory 13 Nov 2026 & Advisory 63 v1.11)
  const checks: PlanCheckIssue[] = [];

  // 1. Duplicate course codes (allow multiple IN498)
  const seen = new Map<string, PlannedCourseEntry>();
  for (const c of realCourses) {
    const key = normalizeCode(c.code);
    if (!key || key === "IN498" || key.includes("XXX")) continue;
    if (seen.has(key)) {
      checks.push({
        id: `dup-${c.id}`,
        severity: "block",
        title: `Duplicate course: ${c.code}`,
        detail: `Appears in both ${formatTermLabel(seen.get(key)!.term)} and ${formatTermLabel(c.term)}.`,
        courseId: c.id,
        term: c.term,
      });
    } else {
      seen.set(key, c);
    }
  }

  // 2. Semester & Summer credit load limits
  for (const term of plan.terms) {
    const cr = termCredits(term);
    const isSummer = !Number.isInteger(term);
    if (isSummer && cr > 10) {
      checks.push({
        id: `load-${term}`,
        severity: "block",
        title: `${formatTermLabel(term)} exceeds 10 cr summer cap`,
        detail: `Currently ${cr} credits. Advisory 13 limits summer registration to 10 credits.`,
        term,
      });
    } else if (!isSummer && cr > 32) {
      checks.push({
        id: `load-${term}`,
        severity: "block",
        title: `${formatTermLabel(term)} exceeds 32 cr hard limit`,
        detail: `Currently ${cr} credits. Maximum overload with CPI ≥ 7.0 & SAPC approval is 32 cr.`,
        term,
      });
    } else if (!isSummer && cr > 28) {
      checks.push({
        id: `load-${term}`,
        severity: "warn",
        title: `${formatTermLabel(term)} is an overload (${cr} cr)`,
        detail: "Requires CPI ≥ 7.0, faculty adviser recommendation, and Chair SAPC approval.",
        term,
      });
    }
  }

  // 3. Global shared Open Elective cap (Advisory 13C: max 2 OE = 8 cr)
  const sharedOECount = plan.courses.filter((c) => c.b === "oe" && Boolean(c.goal)).length;
  if (sharedOECount > 2) {
    checks.push({
      id: "oe-share-cap",
      severity: "block",
      title: `Too many shared Open Electives (${sharedOECount} / 2 max)`,
      detail:
        "Advisory 13C allows at most 2 Open Electives from the base programme to count toward ALL minors and honours combined.",
      basketId: "oe",
    });
  }

  // 4. Total project credit cap (16 cr)
  if (projectCredits > 16) {
    checks.push({
      id: "proj-cap",
      severity: "block",
      title: `Project credits exceed 16 cr cap (${projectCredits} cr)`,
      detail: "A maximum of 16 credits of project courses (XX 299/399/499) count toward graduation.",
    });
  }

  // 5. External Exposure (IN 498) caps
  if (extCredits > 16) {
    checks.push({
      id: "ext-cap",
      severity: "block",
      title: `IN 498 exceeds 16 cr cap (${extCredits} cr)`,
      detail: "At most 16 credits of External Exposure (IN 498) can count toward graduation.",
    });
  }
  const hse498 = realCourses
    .filter((c) => c.b === "hse" && normalizeCode(c.code) === "IN498")
    .reduce((s, c) => s + c.cr, 0);
  if (hse498 > 8) {
    checks.push({
      id: "ext-hse-cap",
      severity: "block",
      title: `IN 498 in HSS Electives exceeds 8 cr (${hse498} cr)`,
      detail: "At most 8 credits of External Exposure can count toward HSS electives.",
      basketId: "hse",
    });
  }
  const opc498 = realCourses
    .filter((c) => c.b === "opc" && normalizeCode(c.code) === "IN498")
    .reduce((s, c) => s + c.cr, 0);
  if (opc498 > 4) {
    checks.push({
      id: "ext-opc-cap",
      severity: "block",
      title: `IN 498 in Open Project exceeds 4 cr (${opc498} cr)`,
      detail: "At most 4 credits of External Exposure can count toward the Open Project requirement.",
      basketId: "opc",
    });
  }

  // 6. Branch Discipline Elective caps (project / online)
  const deCap = BRANCH_DE_CAPS[plan.branch];
  if (deCap) {
    const deCourses = realCourses.filter((c) => c.b === "de");
    const deProj = deCourses.filter((c) => c.kind === "project").reduce((s, c) => s + c.cr, 0);
    const deOnline = deCourses.filter((c) => c.kind === "online").reduce((s, c) => s + c.cr, 0);
    if (deCap.bothMax !== undefined && deProj + deOnline > deCap.bothMax) {
      checks.push({
        id: "de-both-cap",
        severity: "block",
        title: `${plan.branch} DE project + online cap exceeded (${deProj + deOnline}/${deCap.bothMax} cr)`,
        detail: deCap.label,
        basketId: "de",
      });
    }
    if (deCap.projectMax !== undefined && deProj > deCap.projectMax) {
      checks.push({
        id: "de-proj-cap",
        severity: "block",
        title: `${plan.branch} DE project cap exceeded (${deProj}/${deCap.projectMax} cr)`,
        detail: deCap.label,
        basketId: "de",
      });
    }
    if (deCap.onlineMax !== undefined && deOnline > deCap.onlineMax) {
      checks.push({
        id: "de-online-cap",
        severity: "block",
        title: `${plan.branch} disallows online DE courses (${deOnline} cr)`,
        detail: deCap.label,
        basketId: "de",
      });
    }
  }

  // 7. Shortfall warnings on base baskets
  for (const p of baseProg) {
    if (p.need > 0) {
      checks.push({
        id: `short-${p.def.id}`,
        severity: "warn",
        title: `${p.def.label} needs ${p.need} more cr`,
        detail: `${p.counted} / ${p.def.target} cr placed in your plan.`,
        basketId: p.def.id,
      });
    }
  }

  // 8. Empty placeholders in finished semesters
  const finishedSlots = plan.courses.filter((c) => c.ph === 1 && c.term < plan.cur);
  if (finishedSlots.length > 0) {
    checks.push({
      id: "finished-slots",
      severity: "info",
      title: `${finishedSlots.length} unfilled slot(s) in past semesters`,
      detail: "Replace placeholder slots with actual completed courses or move them to upcoming terms.",
    });
  }

  // 9. Comprehensive viva reminder
  checks.push({
    id: "viva-reminder",
    severity: "info",
    title: "Comprehensive viva voce required every active semester",
    detail: "Mandatory P/F activity for publishing grades and meeting graduation requirements (Advisory 13).",
  });

  const blockers = checks.filter((c) => c.severity === "block").length;
  const warnings = checks.filter((c) => c.severity === "warn").length;
  const totalShort = baseProg.reduce((s, p) => s + p.need, 0);

  const verdict: PlanVerdict =
    blockers > 0
      ? {
          ready: false,
          blockers,
          warnings,
          headline: `${blockers} blocking issue${blockers > 1 ? "s" : ""} to fix`,
          subline: `${done} done · ${current} current · ${planned + slotCredits} planned of ${target} cr`,
        }
      : totalShort > 0
        ? {
            ready: false,
            blockers: 0,
            warnings,
            headline: `${totalShort} base credit${totalShort > 1 ? "s" : ""} still unplanned`,
            subline: `${done} done · ${current} current · ${planned + slotCredits} planned of ${target} cr`,
          }
        : {
            ready: true,
            blockers: 0,
            warnings: 0,
            headline: "Graduation requirements covered",
            subline: `${target} base cr met${extra > 0 ? ` + ${extra} additional cr` : ""} · Check minor/honours rules`,
          };

  const suggestBasket = (entry: Partial<PlannedCourseEntry>): string => {
    const code = normalizeCode(entry.code || "");
    if (entry.kind === "ext" || code === "IN498") return "oe";
    if (entry.kind === "project") {
      if ((progressMap["opc"]?.need ?? 0) > 0) return "opc";
      return "x";
    }
    // 1. Exact compulsory match (Institute Core, HSS Core, Math Core, FP/PE, Discipline Core)
    for (const b of baseBaskets) {
      if (b.requiredCodes?.includes(code)) return b.id;
    }
    // 2. Exact eligible basket match (Materials, Math Basket, Science Basket, Discipline Electives)
    for (const b of baseBaskets) {
      if (b.eligibleCodes?.includes(code)) {
        if ((progressMap[b.id]?.need ?? 0) > 0) return b.id;
      }
    }
    // 3. Smart prefix fallback for electives/common courses
    if (code.startsWith("GE")) return "ge";
    if (code.startsWith("PE") || code === "FP100" || code === "FP101") return "fp";
    if (code.startsWith("HS") || code.startsWith("MS") && !code.startsWith("MSE")) {
      if ((progressMap["hse"]?.need ?? 0) > 0) return "hse";
      if ((progressMap["oe"]?.need ?? 0) > 0) return "oe";
      return "x";
    }
    if (code.startsWith("MA")) {
      if ((progressMap["ma"]?.need ?? 0) > 0) return "ma";
      if ((progressMap["bse"]?.need ?? 0) > 0) return "bse";
    }
    if (
      code.startsWith("PH") ||
      code.startsWith("CH") ||
      code.startsWith("CG") ||
      code.startsWith("EH") ||
      code.startsWith("BE")
    ) {
      if ((progressMap["sci"]?.need ?? 0) > 0) return "sci";
      if ((progressMap["bse"]?.need ?? 0) > 0) return "bse";
    }
    if (code.startsWith("ES118") || code === "MSE211" || code === "MSE314") {
      return "mat";
    }
    if ((progressMap["oe"]?.need ?? 0) > 0) return "oe";
    return "x";
  };

  const asText = () => {
    const lines: string[] = [
      `${plan.name} — ${plan.branch} (${plan.cohort})`,
      `Progress: ${done} done | ${current} current | ${planned + slotCredits} planned | ${target} target (+${extra} extra)`,
      "",
    ];
    for (const term of plan.terms) {
      const tc = termCourses(term);
      lines.push(`=== ${formatTermLabel(term)} (${termCredits(term)} cr) ===`);
      for (const c of tc) {
        const g = c.grade ? ` [${c.grade}]` : "";
        const ph = c.ph === 1 ? " (slot)" : "";
        lines.push(`  - ${c.code} · ${c.title} (${c.cr} cr) [${basketMap[c.b]?.short ?? c.b}]${g}${ph}`);
      }
      lines.push("");
    }
    if (goals.length > 0) {
      lines.push("=== Minors & Honours ===");
      for (const g of goals) {
        lines.push(`  ${g.goal.label}: ${g.credits}/${g.target} cr (${g.complete ? "Ready" : "In progress"})`);
      }
    }
    return lines.join("\n");
  };

  return {
    baskets,
    basketMap,
    progress,
    progressMap,
    goals,
    checks,
    totals,
    verdict,
    termCredits,
    termCourses,
    suggestBasket,
    asText,
  };
}
