"use client";

import { useState, useEffect, useMemo, useCallback, useRef } from "react";
import api from "../services/api";
import { useAuth } from "./useAuth";
import { createEngine } from "../lib/gradPlanner/engine";
import {
  createEmptyPlan,
  loadOfficialRoadmap,
  mergeCompletedFromDB,
  resolveBranchForCohort,
  touch,
} from "../lib/gradPlanner/actions";
import {
  clearPlanStorage,
  loadPlanFromStorage,
  savePlanToStorage,
} from "../lib/gradPlanner/storage";
import type { GradPlanState } from "../types/gradPlan";
import type { CurriculumCohortKey } from "../constants/semesterplan";

const UNDO_LIMIT = 60;

export function useGradPlan() {
  const { user } = useAuth();
  const [plan, setPlan] = useState<GradPlanState | null>(null);
  const [syncing, setSyncing] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const undoStack = useRef<GradPlanState[]>([]);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 3000);
  }, []);

  // Initialize from localStorage or seed from user profile
  useEffect(() => {
    const saved = loadPlanFromStorage();
    if (saved) {
      setPlan(saved);
      return;
    }
    const defaultBranch =
      user?.details?.branch || "Computer Science & Engineering";
    const defaultCohort: CurriculumCohortKey = "2025_26";
    const defaultCur = user?.details?.currentSemester || 1;
    const initial = createEmptyPlan(defaultBranch, defaultCohort, defaultCur);
    setPlan(initial);
    savePlanToStorage(initial);
  }, [user?.details?.branch, user?.details?.currentSemester]);

  // Persist every update to localStorage
  useEffect(() => {
    if (plan) savePlanToStorage(plan);
  }, [plan]);

  const mutate = useCallback(
    (updater: (prev: GradPlanState) => GradPlanState, recordUndo = true) => {
      setPlan((prev) => {
        if (!prev) return prev;
        const next = updater(structuredClone(prev));
        if (next === prev) return prev;
        if (recordUndo) {
          undoStack.current.push(structuredClone(prev));
          if (undoStack.current.length > UNDO_LIMIT) undoStack.current.shift();
        }
        return next;
      });
    },
    [],
  );

  const undo = useCallback(() => {
    const prev = undoStack.current.pop();
    if (!prev) return;
    setPlan(prev);
    showToast("Undid last change");
  }, [showToast]);

  const replacePlan = useCallback(
    (next: GradPlanState, message?: string) => {
      setPlan((prev) => {
        if (prev) {
          undoStack.current.push(structuredClone(prev));
          if (undoStack.current.length > UNDO_LIMIT) undoStack.current.shift();
        }
        return touch(next);
      });
      if (message) showToast(message);
    },
    [showToast],
  );

  const syncCompletedFromDB = useCallback(async () => {
    if (!plan) return;
    setSyncing(true);
    try {
      const results = await Promise.allSettled(
        [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((sem) =>
          api.get(`/user/semester-details/${sem}`),
        ),
      );

      const dbSemesters: {
        semester: number;
        courses: { code?: string; courseCode?: string; grade: string }[];
      }[] = [];

      for (const res of results) {
        if (res.status === "fulfilled") {
          const semObj = res.value?.data?.semester;
          if (semObj && Array.isArray(semObj.courses) && semObj.courses.length > 0) {
            dbSemesters.push({
              semester: Number(semObj.semester),
              courses: semObj.courses,
            });
          }
        }
      }

      if (dbSemesters.length === 0) {
        showToast("No saved semester records found in your account yet.");
        return;
      }

      const engineSnapshot = createEngine(plan);
      mutate((prev) =>
        mergeCompletedFromDB(prev, dbSemesters, engineSnapshot.suggestBasket),
      );
      const total = dbSemesters.reduce((s, x) => s + x.courses.length, 0);
      showToast(`Synced ${total} completed courses from ${dbSemesters.length} semester(s).`);
    } catch {
      showToast("Could not sync semester records from server.");
    } finally {
      setSyncing(false);
    }
  }, [plan, mutate, showToast]);

  const loadRoadmap = useCallback(
    (branch?: string, cohort?: CurriculumCohortKey) => {
      const targetCohort = cohort ?? plan?.cohort ?? "2025_26";
      const targetBranch = resolveBranchForCohort(
        branch ?? user?.details?.branch ?? plan?.branch,
        targetCohort,
      );
      mutate((prev) => loadOfficialRoadmap(prev, targetBranch, targetCohort));
      showToast(`Reset & loaded official ${targetBranch} roadmap`);
    },
    [mutate, plan?.branch, plan?.cohort, user?.details?.branch, showToast],
  );

  const resetPlan = useCallback(() => {
    const defaultCohort: CurriculumCohortKey = plan?.cohort ?? "2025_26";
    const defaultBranch = resolveBranchForCohort(
      user?.details?.branch,
      defaultCohort,
    );
    const defaultCur = user?.details?.currentSemester || 1;
    clearPlanStorage();
    undoStack.current = [];
    const fresh = createEmptyPlan(defaultBranch, defaultCohort, defaultCur);
    setPlan(fresh);
    savePlanToStorage(fresh);
    showToast("Planner reset to a clean slate");
  }, [plan?.cohort, user?.details?.branch, user?.details?.currentSemester, showToast]);

  const engine = useMemo(() => (plan ? createEngine(plan) : null), [plan]);

  return {
    plan,
    engine,
    syncing,
    toast,
    showToast,
    canUndo: undoStack.current.length > 0,
    mutate,
    undo,
    replacePlan,
    syncCompletedFromDB,
    loadRoadmap,
    resetPlan,
  };
}
