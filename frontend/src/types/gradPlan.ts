import type { CurriculumCohortKey } from "../constants/semesterplan";

export type CourseKind = "course" | "project" | "online" | "special" | "ext";
export type OnlinePlatform = "nptel" | "coursera" | "edx" | "other";
export type BasketColorGroup =
  | "humanities"
  | "science"
  | "engineering"
  | "core"
  | "elective"
  | "open"
  | "extra";

export interface PlannedCourseEntry {
  id: string;
  /** 1 if this is an unfilled placeholder slot (e.g. "Open Elective") */
  ph?: 0 | 1;
  code: string;
  title: string;
  cr: number;
  /** Integer 1..12 for regular semesters, 2*year + 0.5 for summer (e.g. 4.5) */
  term: number;
  /** Assigned basket id */
  b: string;
  /** Optional goal id (e.g. "honours" or "minor:CSE") */
  goal?: string;
  kind: CourseKind;
  plat?: OnlinePlatform;
  /** True/1 if departmental or academic office override approved */
  okd?: 0 | 1;
  /** Actual letter grade when synced from DB */
  grade?: string;
  /** True if synced directly from user's DB semester records */
  fromDB?: boolean;
}

export interface CustomBasket {
  id: string;
  label: string;
  short: string;
  target: number;
  group: BasketColorGroup;
}

export interface PlanGoal {
  /** "honours" or "minor:<CODE>" */
  id: string;
  type: "honours" | "minor";
  label: string;
  minorCode?: string;
}

export interface GradPlanState {
  v: 1;
  name: string;
  /** Branch name matching keys in CURRICULUM_PLANS & branches */
  branch: string;
  cohort: CurriculumCohortKey;
  /** Current active semester (courses with term < cur are completed). 99 = all finished */
  cur: number;
  /** Ordered list of active term numbers (e.g. [1,2,3,4,4.5,5,6,7,8]) */
  terms: number[];
  courses: PlannedCourseEntry[];
  /** User-overridden target credits per basket id */
  targets: Record<string, number>;
  /** Custom user-created baskets */
  custom: CustomBasket[];
  /** Tracked Honours / Minor goals */
  goals: PlanGoal[];
  /** ISO timestamp of last DB sync */
  lastSyncedAt?: string;
  /** Last modified timestamp (epoch ms) */
  t: number;
}

export interface BasketDefinition {
  id: string;
  label: string;
  short: string;
  target: number;
  baseTarget: number;
  group: BasketColorGroup;
  isCustom?: boolean;
  /** Courses that MUST be taken in this basket (normalized code keys) */
  requiredCodes?: string[];
  /** Allowed codes for this basket (optional) */
  eligibleCodes?: string[];
  /** Max credits of IN498 External Exposure allowed in this basket */
  max498?: number;
  /** Notes / advisory hints */
  hint?: string;
}

export interface BasketProgress {
  def: BasketDefinition;
  done: number;
  current: number;
  planned: number;
  slotCredits: number;
  counted: number;
  need: number;
  surplus: number;
  courses: PlannedCourseEntry[];
}

export type CheckSeverity = "block" | "warn" | "info";

export interface PlanCheckIssue {
  id: string;
  severity: CheckSeverity;
  title: string;
  detail: string;
  basketId?: string;
  courseId?: string;
  term?: number;
}

export interface GoalRuleStatus {
  label: string;
  ok: boolean;
  detail: string;
}

export interface GoalProgress {
  goal: PlanGoal;
  credits: number;
  target: number;
  sharedOE: number;
  courses: PlannedCourseEntry[];
  rules: GoalRuleStatus[];
  complete: boolean;
}

export interface PlanTotals {
  target: number;
  done: number;
  current: number;
  planned: number;
  slotCredits: number;
  extra: number;
  projectCredits: number;
  extCredits: number;
  onlineCredits: number;
  sharedOECredits: number;
}

export interface PlanVerdict {
  ready: boolean;
  blockers: number;
  warnings: number;
  headline: string;
  subline: string;
}
