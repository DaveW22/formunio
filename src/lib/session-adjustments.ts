export type SessionMode = "standard" | "lighter" | "return" | "challenge";

export type SessionAdjustment = {
  lessTime: boolean;
  fewerWorkingSets: boolean;
  lowerLoad: boolean;
  easierVariations: boolean;
};

export const defaultSessionAdjustment: SessionAdjustment = { lessTime: false, fewerWorkingSets: false, lowerLoad: false, easierVariations: false };
export const RETURN_AFTER_BREAK_DAYS = 14;

export function daysSince(timestamp: string | undefined, now = Date.now()): number | null {
  if (!timestamp) return null;
  return Math.max(0, Math.floor((now - new Date(timestamp).getTime()) / 86400000));
}

export function shouldOfferReturn(lastCompletedAt: string | undefined, now = Date.now()): boolean {
  const days = daysSince(lastCompletedAt, now);
  return days !== null && days >= RETURN_AFTER_BREAK_DAYS;
}

type AdjustableExercise = { sets: number; reps: string; id: string; substitutionId: string; sessionOriginalSets?: number; sessionOriginalReps?: string; sessionLoadNote?: string };

/** Applies a temporary session-only view. The saved plan is never changed by this function. */
export function applySessionAdjustment<T extends AdjustableExercise>(plan: T[], mode: SessionMode, adjustment: SessionAdjustment): T[] {
  return plan.map((exercise, index) => ({
    ...exercise,
    sessionOriginalSets: exercise.sets,
    sessionOriginalReps: exercise.reps,
    sets: mode === "lighter" || mode === "return" ? Math.max(1, adjustment.fewerWorkingSets ? exercise.sets - 1 : exercise.sets) : exercise.sets,
    reps: mode === "lighter" || mode === "return" ? (adjustment.lessTime && index > 3 ? "skip" : exercise.reps) : exercise.reps,
    sessionLoadNote: mode === "lighter" || mode === "return" ? (adjustment.lowerLoad ? "Use a lighter load than the saved plan; do not infer a percentage." : undefined) : undefined,
  })).filter(exercise => exercise.reps !== "skip");
}
