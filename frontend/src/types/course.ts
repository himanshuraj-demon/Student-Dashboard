export interface Course {
  code?: string;
  title: string;
  credits: number;
}

export interface CourseBasket {
  basketName: string;
  minimumCredits: number;
  courses: Course[];
}

export interface Branch {
  branchCode: string;
  branchName: string;
  totalCredits: number;
  coreCredits: number;
  electiveCredits: number;
  mandatoryScienceBasketRequirements: string;
  mandatoryMathBasketRequirements: string;
  openElectiveRequirements: Record<string, number>;
  projectRequirements: string;
  disciplineCoreCourses: Course[];
  disciplineElectiveBaskets: CourseBasket[];
}

export type CourseType = "core" | "elective" | "basket" | "your";

export interface Note {
  _id: string;
  title: string;
  description: string;
  theme: {
    bg: string;
    text: string;
  };
}

export interface Todo {
  _id?: string;
  title: string;
  description?: string;
  time?: string;
  tag: "coding" | "game" | "study" | "music" | "fitness" | "personal";
  pinned: boolean;
  completed: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export const CATEGORY_COLORS: Record<
  CourseType,
  { bg: string; dot: string }
> = {
  core: {
    bg: "bg-[var(--bg-elevated)]/70 border border-[var(--border-subtle)] hover:border-[var(--gold-border)]",
    dot: "bg-[var(--gold-solid)]",
  },
  elective: {
    bg: "bg-[var(--bg-elevated)]/70 border border-[var(--border-subtle)] hover:border-[var(--gold-border)]",
    dot: "bg-amber-500",
  },
  basket: {
    bg: "bg-emerald-500/8 border border-emerald-500/20 hover:border-emerald-500/40",
    dot: "bg-emerald-500",
  },
  your: {
    bg: "bg-[var(--bg-elevated)]/70 border border-[var(--border-subtle)] hover:border-[var(--gold-border)]",
    dot: "bg-sky-500",
  },
};
