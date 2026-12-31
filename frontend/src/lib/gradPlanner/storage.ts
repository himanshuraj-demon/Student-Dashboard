import type { GradPlanState } from "../../types/gradPlan";
import { sanitizePlan } from "./planFile";

const STORAGE_KEY = "smartos_grad_plan_v1";

/**
 * Storage adapter — currently backed by browser localStorage.
 * When migrating to NestJS + DB later, replace loadPlan / savePlan / clearPlan
 * with API calls without touching any UI or rules engine code.
 */
export function loadPlanFromStorage(): GradPlanState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return sanitizePlan(JSON.parse(raw));
  } catch {
    return null;
  }
}

export function savePlanToStorage(plan: GradPlanState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(plan));
  } catch {
    // Quota exceeded or storage disabled — silently ignore
  }
}

export function clearPlanStorage(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
}
