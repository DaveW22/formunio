import { getExerciseGuidance, type ExerciseGuidance } from "@/lib/exercises";
import { getEquipmentAlternatives, type EquipmentId, type LocationMode, type SessionLocation } from "@/lib/equipment";

export const routineFocuses = [
  { id: "full-body", name: "Full body foundations", description: "Whole body", muscles: "A balanced session across the whole body." },
  { id: "glutes-hips", name: "Glutes & hips", description: "Bottom and hip muscles", muscles: "More work for the glutes and hip muscles, with support from the rest of the body." },
  { id: "legs-balance", name: "Legs & balance", description: "Thighs, calves and stability", muscles: "More work for the legs and steady, controlled balance." },
  { id: "chest-pushing", name: "Chest & pushing", description: "Chest, shoulders and triceps", muscles: "More pushing work for the chest, shoulders and back of the arms." },
  { id: "back-posture", name: "Back & posture", description: "Back and pulling movements", muscles: "More pulling work for the back, with posture-friendly trunk control." },
  { id: "upper-body", name: "Upper body basics", description: "Chest, back, shoulders and arms", muscles: "A simple upper-body mix of pushing and pulling movements." },
  { id: "core-stability", name: "Core & stability", description: "Trunk control and support", muscles: "More controlled trunk work, supported by hips and legs." },
] as const;

export type RoutineFocusId = typeof routineFocuses[number]["id"];
export type PlanPreferences = {
  primaryFocus: RoutineFocusId;
  secondaryFocus: RoutineFocusId | "none";
  starterRoutine: "balanced" | "focused";
  locationMode: LocationMode;
  sessionLocation: SessionLocation;
  homeEquipment: EquipmentId[];
  loadInfo: string;
};

export const defaultPlanPreferences: PlanPreferences = { primaryFocus: "full-body", secondaryFocus: "none", starterRoutine: "balanced", locationMode: "Home", sessionLocation: "Home", homeEquipment: ["bodyweight", "mat", "stable-support", "dumbbells"], loadInfo: "" };

const focusExercises: Record<RoutineFocusId, string[]> = {
  "full-body": ["goblet-squat", "incline-push-up", "dumbbell-row", "glute-bridge", "dead-bug"],
  "glutes-hips": ["glute-bridge", "goblet-squat", "dumbbell-row", "dead-bug", "incline-push-up"],
  "legs-balance": ["goblet-squat", "glute-bridge", "chair-squat", "dead-bug", "incline-push-up"],
  "chest-pushing": ["incline-push-up", "goblet-squat", "dumbbell-row", "glute-bridge", "dead-bug"],
  "back-posture": ["dumbbell-row", "glute-bridge", "incline-push-up", "goblet-squat", "dead-bug"],
  "upper-body": ["incline-push-up", "dumbbell-row", "goblet-squat", "glute-bridge", "dead-bug"],
  "core-stability": ["dead-bug", "glute-bridge", "goblet-squat", "dumbbell-row", "incline-push-up"],
};

export function getRoutineFocus(id: RoutineFocusId) { return routineFocuses.find(focus => focus.id === id) || routineFocuses[0]; }

function canUseEquipment(guidance: ExerciseGuidance, equipment: EquipmentId[], location: SessionLocation) {
  if (guidance.equipment === "None") return true;
  if (location === "Gym") return true;
  if (guidance.equipment === "Dumbbell or backpack") return equipment.some(item => ["dumbbells", "adjustable-dumbbells", "kettlebell", "weighted-backpack"].includes(item));
  if (guidance.equipment === "Resistance band") return equipment.includes("resistance-bands");
  if (guidance.equipment === "Counter or bench") return equipment.includes("stable-support");
  if (guidance.equipment === "Stable chair") return equipment.includes("stable-support");
  if (guidance.equipment === "Wall") return equipment.includes("stable-support");
  return false;
}

function replacementFor(id: string, equipment: EquipmentId[]) {
  const alternatives = getEquipmentAlternatives(id);
  const match = alternatives.find(alternative => alternative.equipment.some(item => equipment.includes(item)));
  return match ? match.id : null;
}

export function buildPlan(preferences: PlanPreferences, options: { locationMode: LocationMode; sessionLocation: SessionLocation; homeEquipment: EquipmentId[]; experience: string; sessionLength: string }) {
  const ids = [...focusExercises[preferences.primaryFocus]];
  if (preferences.secondaryFocus !== "none") {
    for (const id of focusExercises[preferences.secondaryFocus]) if (!ids.includes(id)) ids.push(id);
  }
  const count = options.sessionLength === "20 minutes" ? 4 : options.sessionLength === "45 minutes" ? 6 : 5;
  const available = options.sessionLocation === "Gym" ? ["gym"] as EquipmentId[] : options.homeEquipment;
  const chosen = ids.slice(0, count).flatMap(id => {
    const source = getExerciseGuidance(id);
    const replacementId = canUseEquipment(source, available, options.sessionLocation) ? id : replacementFor(id, available);
    if (!replacementId) return [];
    const resolved = getExerciseGuidance(replacementId);
    const sets = options.experience === "Beginner" ? 2 : 3;
    const alternative = getEquipmentAlternatives(resolved.id)[0];
    const substitutionId = resolved.id === id ? alternative?.id || id : id;
    return [{ id: resolved.id, name: resolved.name, detail: resolved.summary, sets, reps: resolved.id === "dead-bug" || resolved.id === "heel-tap" ? "6 each side" : resolved.id.includes("row") ? "10" : "8", repMode: resolved.id === "dead-bug" || resolved.id === "heel-tap" ? "left-right" : "reps", rest: resolved.id === "glute-bridge" || resolved.id === "supported-bridge" || resolved.id === "dead-bug" || resolved.id === "heel-tap" ? 45 : 60, equipment: resolved.equipment, substitution: getExerciseGuidance(substitutionId).name, substitutionId }];
  });
  return chosen;
}
