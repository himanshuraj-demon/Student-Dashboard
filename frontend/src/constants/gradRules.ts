import { branches, courseMasterList, scienceandmathbascket } from "./courses";
import { MINORS, MINOR_COURSES } from "./minors";
import type { CurriculumCohortKey } from "./semesterplan";
import type { BasketDefinition, CourseKind } from "../types/gradPlan";

/** Normalize a course code like "ES:112", "ES 101 (E)", "es112" -> "ES112" / "ES101" */
export function normalizeCode(raw: string): string {
  return raw
    .toUpperCase()
    .replace(/\([^)]*\)/g, "") // strip section suffixes like (E), (H), (A)
    .replace(/[^A-Z0-9-]/g, "");
}

/** Display code like "ES112" -> "ES 112", "FP:100" -> "FP 100" */
export function formatCode(raw: string): string {
  const clean = normalizeCode(raw);
  const m = clean.match(/^([A-Z]+)(\d+.*)$/);
  return m ? `${m[1]} ${m[2]}` : raw.trim();
}

/** Look up course title from master list (normalized fallback) */
const NORMALIZED_MASTER: Record<string, { code: string; title: string; credits: number }> = {};
for (const [code, meta] of Object.entries(courseMasterList)) {
  NORMALIZED_MASTER[normalizeCode(code)] = {
    code: normalizeCode(code),
    title: meta.title,
    credits: meta.credits,
  };
}

export function lookupCourse(code: string): { code: string; title: string; credits: number; known: boolean } {
  const norm = normalizeCode(code);
  const hit = NORMALIZED_MASTER[norm];
  if (hit) return { ...hit, known: true };
  return { code: norm, title: "", credits: 4, known: false };
}

/** All catalogue entries sorted for autocomplete/search */
export const CATALOGUE_OPTIONS = Object.values(NORMALIZED_MASTER).sort((a, b) =>
  a.code.localeCompare(b.code),
);

/** Cohort-aware credit resolver (handles ES112: 3 cr <=2025, 4 cr >=2026) */
export function creditOf(code: string, cohort: CurriculumCohortKey): number {
  const norm = normalizeCode(code);
  if (norm === "ES112") return cohort === "2026_onwards" ? 4 : 3;
  if (norm === "EE221") return 3;
  if (norm === "EE226") return 4;
  return NORMALIZED_MASTER[norm]?.credits ?? 4;
}

/** Infer course kind from code */
export function inferCourseKind(code: string): CourseKind {
  const norm = normalizeCode(code);
  if (norm === "IN498") return "ext";
  if (/^[A-Z]+[1-4]99$/.test(norm)) return "project";
  if (/^[A-Z]+69[12]/.test(norm)) return "special";
  return "course";
}

export const SCIENCE_BASKET_CODES = Object.keys(scienceandmathbascket)
  .filter((c) => !c.startsWith("MA"))
  .map(normalizeCode);

export const MATH_BASKET_CODES = Object.keys(scienceandmathbascket)
  .filter((c) => c.startsWith("MA"))
  .map(normalizeCode);

export const MATERIALS_BASKET_CODES = ["ES118", "MSE211", "MSE314"];

/** Discipline elective project/online caps per branch (Advisory 13 Nov 2026) */
export const BRANCH_DE_CAPS: Record<
  string,
  { projectMax?: number; onlineMax?: number; bothMax?: number; label: string }
> = {
  "Artificial Intelligence": { bothMax: 8, label: "Projects + online ≤ 8 cr" },
  "Computer Science & Engineering": { bothMax: 8, label: "Projects + online ≤ 8 cr" },
  "Chemical Engineering": { projectMax: 8, label: "CL 299/399/499 projects ≤ 8 cr" },
  "Materials Engineering": { projectMax: 8, label: "MSE 299/399/499 projects ≤ 8 cr" },
  "Mechanical Engineering": { projectMax: 8, onlineMax: 0, label: "Projects ≤ 8 cr; online ME disallowed" },
  "Electrical Engineering": { projectMax: 0, onlineMax: 0, label: "Projects & online EE do not count as DE" },
  "Civil Engineering": { label: "12 cr Design/Applications + 8–12 cr General CE" },
  "Integrated Circuit Design & Technology": { label: "≥2 Materials/Device, ≥2 Circuits, ≥1 Manufacturing" },
};

/** Build base BTech degree baskets for a given branch & cohort */
export function buildBaseBaskets(
  branch: string,
  cohort: CurriculumCohortKey,
): BasketDefinition[] {
  const isLate = cohort === "2025_26" || cohort === "2026_onwards";
  const isPre2022 = cohort === "before_2022";
  const es112Cr = cohort === "2026_onwards" ? 4 : 3;

  // Discipline core / elective targets per Advisory 13 (Nov 2026)
  const coreByBranch: Record<string, number> = {
    "Artificial Intelligence": 44,
    "Chemical Engineering": isLate ? 44 : 42,
    "Civil Engineering": 42,
    "Computer Science & Engineering": 36,
    "Electrical Engineering": isLate ? 44 : 43,
    "Integrated Circuit Design & Technology": 44,
    "Materials Engineering": isLate ? 44 : 42,
    "Mechanical Engineering": 44,
  };

  const elecByBranch: Record<string, number> = {
    "Artificial Intelligence": isLate ? 24 : 20,
    "Chemical Engineering": isLate ? 24 : 20,
    "Civil Engineering": isLate ? 24 : 20,
    "Computer Science & Engineering": isLate ? 32 : 26,
    "Electrical Engineering": isLate ? 24 : 20,
    "Integrated Circuit Design & Technology": isLate ? 24 : 20,
    "Materials Engineering": isLate ? 24 : 20,
    "Mechanical Engineering": isLate ? 24 : 20,
  };

  const dcTarget = (coreByBranch[branch] ?? 42) + (cohort === "2026_onwards" ? 1 : 0);
  const deTarget = elecByBranch[branch] ?? 24;

  // Pull exact branch core & elective course codes from existing branches dataset
  const branchData = (branches as Record<
    string,
    {
      disciplineCoreCourses?: { code?: string }[];
      disciplineElectiveBaskets?: { courses?: { code?: string }[] }[];
    }
  >)[branch];
  const branchCoreCodes = (branchData?.disciplineCoreCourses ?? [])
    .map((c) => (c.code ? normalizeCode(c.code) : ""))
    .filter(Boolean);
  const branchElectiveCodes = (branchData?.disciplineElectiveBaskets ?? [])
    .flatMap((bsk) => bsk.courses ?? [])
    .map((c) => (c.code ? normalizeCode(c.code) : ""))
    .filter((c) => c && !c.includes("XXX"));

  if (isPre2022) {
    return [
      { id: "hsc", label: "HSS Compulsory", short: "HSS Core", target: 16, baseTarget: 16, group: "humanities", requiredCodes: ["HS151", "HS221"] },
      { id: "hse", label: "HSS Electives", short: "HSS El.", target: 16, baseTarget: 16, group: "humanities", max498: 8 },
      { id: "msc", label: "Mathematics (I–IV)", short: "Math", target: 16, baseTarget: 16, group: "science", requiredCodes: ["MA101", "MA102", "MA201", "MA202"] },
      { id: "sci", label: "Basic Science Core", short: "BS Core", target: 16, baseTarget: 16, group: "science" },
      { id: "bse", label: "Basic Science Electives", short: "BS El.", target: 8, baseTarget: 8, group: "science" },
      { id: "esc", label: "Engineering Science", short: "ES Core", target: 29, baseTarget: 29, group: "engineering" },
      { id: "dc", label: "Discipline Core", short: "Core", target: dcTarget, baseTarget: dcTarget, group: "core" },
      { id: "oe", label: "Open Electives", short: "Open El.", target: 16, baseTarget: 16, group: "open", max498: 16 },
      { id: "fp", label: "Foundation & PE", short: "FP / PE", target: 5, baseTarget: 5, group: "engineering", requiredCodes: ["FP100", "FP101", "PE101", "PE102", "PE103", "PE104"] },
    ];
  }

  return [
    {
      id: "hsc",
      label: "HSS Compulsory",
      short: "HSS Core",
      target: isLate ? 8 : 16,
      baseTarget: isLate ? 8 : 16,
      group: "humanities",
      requiredCodes: isLate
        ? ["HS191", "HS192", "HS151"]
        : ["HS191", "HS192", "HS151", "HS201", "HS221"],
      hint: isLate
        ? "HS 191 (2), HS 192 (2), HS 151 (4)"
        : "HS 191 (2), HS 192 (2), HS 151 (4), HS 201 (4), HS 221 (4)",
    },
    {
      id: "hse",
      label: "HSS Electives",
      short: "HSS El.",
      target: 8,
      baseTarget: 8,
      group: "humanities",
      max498: 8,
      hint: "Up to 8 cr of IN 498 External Exposure may count here.",
    },
    {
      id: "ge",
      label: "General Education Basket",
      short: "GE",
      target: 4,
      baseTarget: 4,
      group: "humanities",
      requiredCodes: ["GE101", "GE201"],
      hint: "2 courses × 2 cr (Pass/Fail).",
    },
    {
      id: "msc",
      label: "Mathematics Compulsory",
      short: "Math Core",
      target: 8,
      baseTarget: 8,
      group: "science",
      requiredCodes: ["MA103", "MA104", "MA203"],
      hint: "MA 103 (4), MA 104 (2), MA 203 (2)",
    },
    {
      id: "ma",
      label: "Mathematics Basket",
      short: "Math Bsk.",
      target: 2,
      baseTarget: 2,
      group: "science",
      eligibleCodes: MATH_BASKET_CODES,
      hint: "MA 204, MA 205, or MA 206 (2 cr).",
    },
    {
      id: "sci",
      label: "Science Basket",
      short: "Science",
      target: 8,
      baseTarget: 8,
      group: "science",
      eligibleCodes: SCIENCE_BASKET_CODES,
      hint:
        branch === "Electrical Engineering"
          ? "PH 201 is mandatory as one Science Basket course."
          : branch === "Integrated Circuit Design & Technology"
            ? "One of PH 203 / PH 510 / Physics of Materials is mandatory."
            : branch === "Materials Engineering"
              ? "One of PH 201 / PH 202 / CH 203 is mandatory."
              : "2 courses (8 cr) from approved Science Basket.",
    },
    {
      id: "bse",
      label: "Basic Science Electives",
      short: "BS El.",
      target: 4,
      baseTarget: 4,
      group: "science",
      hint: "4 cr of BS electives (Science Basket courses also count).",
    },
    {
      id: "esc",
      label: "Institute Core (ES / BS Lab)",
      short: "Inst. Core",
      target: isLate ? 28 + (es112Cr - 3) : 28,
      baseTarget: isLate ? 28 + (es112Cr - 3) : 28,
      group: "engineering",
      requiredCodes: isLate
        ? ["BS192", "ES101", "ES112", "ES114", "ES115", "ES116", "ES117", "ES119", "ES243"]
        : ["BS192", "ES101", "ES112", "ES113", "ES114", "ES115", "ES116", "ES117", "ES243"],
      hint: isLate
        ? `Includes ES 112 (${es112Cr} cr) & ES 119 Principles of AI (4 cr).`
        : "Includes ES 112 (3 cr) & ES 113 Data Centric Computing (3 cr).",
    },
    {
      id: "mat",
      label: "Materials Engineering Basket",
      short: "Materials",
      target: 3,
      baseTarget: 3,
      group: "engineering",
      eligibleCodes: MATERIALS_BASKET_CODES,
      hint: "ES 118, MSE 211, or MSE 314 (3 cr).",
    },
    {
      id: "dc",
      label: "Discipline Core",
      short: "Core",
      target: dcTarget,
      baseTarget: dcTarget,
      group: "core",
      requiredCodes: branchCoreCodes,
      hint: `Mandatory ${branch} core courses.`,
    },
    {
      id: "de",
      label: "Discipline Electives",
      short: "Disc. El.",
      target: deTarget,
      baseTarget: deTarget,
      group: "elective",
      eligibleCodes: branchElectiveCodes,
      hint: BRANCH_DE_CAPS[branch]?.label,
    },
    {
      id: "opc",
      label: "Open Project Course",
      short: "Open Proj.",
      target: 4,
      baseTarget: 4,
      group: "open",
      max498: 4,
      hint: "4 cr required after Year 1 (IN 498 may count here).",
    },
    {
      id: "oe",
      label: "Open Electives",
      short: "Open El.",
      target: isLate ? 20 : 16,
      baseTarget: isLate ? 20 : 16,
      group: "open",
      max498: 16,
      hint: "Up to 2 Open Electives may also count towards Minor(s)/Honours.",
    },
    {
      id: "fp",
      label: "Foundation & Physical Ed.",
      short: "FP / PE",
      target: 4,
      baseTarget: 4,
      group: "engineering",
      requiredCodes: ["FP100", "PE101", "PE102", "PE103", "PE104"],
      hint: "FP 100 (4 cr) + 4 semesters of PE (0 cr).",
    },
  ];
}

/** Minor rule metadata for engine validation (Advisory 63 v1.11, Sept 2026) */
export interface MinorValidationRule {
  code: string;
  name: string;
  requiredCredits: number;
  excludedBranches?: string[];
  mandatoryCodes?: string[];
  waiveForBranches?: Record<string, string[]>;
  anyOf?: { label: string; minCount: number; codes: string[] }[];
  minBasketCredits?: { label: string; minCredits: number; codes: string[] };
  projectMaxCount?: number;
  projectMaxCredits?: number;
  nptelOnly?: boolean;
  nptelMaxCredits?: number;
  minThemes?: number;
  approvedCodes?: string[];
}

export const MINOR_VALIDATION_RULES: Record<string, MinorValidationRule> = {
  ARCH: {
    code: "ARCH",
    name: "Archaeological Sciences",
    requiredCredits: 20,
    projectMaxCount: 1,
    approvedCodes: MINOR_COURSES.filter((c) => c.minorCode === "ARCH").map((c) => normalizeCode(c.courseCode)),
  },
  AI: {
    code: "AI",
    name: "Artificial Intelligence",
    requiredCredits: 20,
    excludedBranches: ["Artificial Intelligence"],
    mandatoryCodes: ["CS303"],
    anyOf: [
      {
        label: "≥ 2 AI core courses",
        minCount: 2,
        codes: ["ES204", "ES242", "ES244", "ES245", "ES335", "ES336", "CS201", "CS203", "CS328", "CS329"],
      },
    ],
    projectMaxCount: 1,
  },
  BME: {
    code: "BME",
    name: "Biomedical Engineering",
    requiredCredits: 20,
    projectMaxCount: 1,
    minBasketCredits: {
      label: "BME approved basket",
      minCredits: 16,
      codes: MINOR_COURSES.filter((c) => c.minorCode === "BME").map((c) => normalizeCode(c.courseCode)),
    },
  },
  CM: {
    code: "CM",
    name: "Computational Mechanics",
    requiredCredits: 20,
    anyOf: [
      {
        label: "At least 1 of ES 622 / ME 605",
        minCount: 1,
        codes: ["ES622", "ME605"],
      },
    ],
    projectMaxCount: 1,
  },
  CSE: {
    code: "CSE",
    name: "Computer Science and Engineering",
    requiredCredits: 20,
    excludedBranches: ["Computer Science & Engineering"],
    mandatoryCodes: ["ES242"],
    waiveForBranches: { "Artificial Intelligence": ["ES242"] },
    anyOf: [
      {
        label: "≥ 2 CSE core courses",
        minCount: 2,
        codes: ["ES214", "ES204", "ES336", "CS201", "CS202", "CS329", "CS330", "CS331"],
      },
    ],
    projectMaxCount: 1,
    nptelOnly: true,
  },
  DA: {
    code: "DA",
    name: "Data Analytics",
    requiredCredits: 20,
    minBasketCredits: {
      label: "Data Analytics basket",
      minCredits: 12,
      codes: MINOR_COURSES.filter((c) => c.minorCode === "DA").map((c) => normalizeCode(c.courseCode)),
    },
    projectMaxCount: 1,
    projectMaxCredits: 4,
    nptelOnly: true,
    nptelMaxCredits: 4,
  },
  ICDT: {
    code: "ICDT",
    name: "Integrated Circuit Design and Technology",
    requiredCredits: 20,
    excludedBranches: ["Integrated Circuit Design & Technology"],
    anyOf: [
      {
        label: "≥ 2 ICDT core courses",
        minCount: 2,
        codes: ["EE322", "EE227", "ES336", "ES204", "ES247", "EE226", "EE501", "EE504", "EE503"],
      },
    ],
    projectMaxCount: 1,
  },
  QT: {
    code: "QT",
    name: "Quantum Technologies",
    requiredCredits: 20,
    mandatoryCodes: ["PH202"],
    anyOf: [
      {
        label: "≥ 2 Quantum basket courses",
        minCount: 2,
        codes: ["PH616", "PH643", "TBDQTLAB", "TBDSSP", "TBDQMAT", "TBDQSENS"],
      },
    ],
    projectMaxCount: 1,
  },
  ROBO: {
    code: "ROBO",
    name: "Robotics",
    requiredCredits: 20,
    anyOf: [
      {
        label: "At least 1 of ME 639 / ES 408",
        minCount: 1,
        codes: ["ME639", "ES408"],
      },
    ],
    projectMaxCredits: 8,
  },
  SUSDEV: {
    code: "SUSDEV",
    name: "Sustainable Development",
    requiredCredits: 20,
    minThemes: 2,
    approvedCodes: MINOR_COURSES.filter((c) => c.minorCode === "SUSDEV").map((c) => normalizeCode(c.courseCode)),
  },
};

export function getMinorOptions(branch: string) {
  return MINORS.filter((m) => {
    const rule = MINOR_VALIDATION_RULES[m.code];
    if (rule?.excludedBranches?.includes(branch)) return false;
    return true;
  });
}

/** Map category string from official semesterplan.ts to basket id */
export function categoryToBasket(
  category: string | undefined,
  code: string,
  title: string,
): string {
  const norm = normalizeCode(code);
  const t = title.toLowerCase();
  if (norm === "FP100" || norm.startsWith("PE")) return "fp";
  if (norm === "GE101" || norm === "GE201" || category === "general_education") return "ge";
  if (["HS191", "HS192", "HS151", "HS201", "HS221"].includes(norm)) return "hsc";
  if (category === "humanities") return t.includes("elective") ? "hse" : "hsc";
  if (["MA103", "MA104", "MA203", "MA101", "MA102", "MA201", "MA202"].includes(norm)) return "msc";
  if (category === "math" || t.includes("mathematics basket")) return "ma";
  if (category === "basic_science") return t.includes("elective") ? "bse" : norm === "BS192" ? "esc" : "sci";
  if (category === "materials" || t.includes("materials engineering basket")) return "mat";
  if (category === "engineering_science") return "esc";
  if (category === "project" || t.includes("open project")) return "opc";
  if (category === "open_elective" || t.includes("open elective")) return "oe";
  if (category === "elective" || category === "basket") return "de";
  return "dc";
}

/** Human-readable term label: 1 -> "Sem 1", 4.5 -> "Summer 2" */
export function formatTermLabel(term: number): string {
  if (Number.isInteger(term)) return `Sem ${term}`;
  const yr = Math.floor(term / 2);
  return `Summer ${yr}`;
}
