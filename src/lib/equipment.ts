import type { MuscleId } from "@/lib/exercises";

export const homeEquipmentOptions = [
  { id: "bodyweight", label: "Include bodyweight exercises", description: "Add movements with no equipment" },
  { id: "mat", label: "Mat", description: "Floor comfort and grip" },
  { id: "stable-support", label: "Stable chair/support", description: "A secure chair, wall or counter" },
  { id: "resistance-bands", label: "Resistance bands", description: "Bands with a secure setup" },
  { id: "dumbbells", label: "Dumbbells", description: "Fixed-weight dumbbells" },
  { id: "adjustable-dumbbells", label: "Adjustable dumbbells", description: "Dumbbells with known increments" },
  { id: "kettlebell", label: "Kettlebell", description: "One or more kettlebells" },
  { id: "weighted-backpack", label: "Suitable weighted backpack", description: "Secure, close-to-body loading only" },
  { id: "not-sure", label: "I’m not sure", description: "Use conservative bodyweight options" },
] as const;

export type EquipmentId = typeof homeEquipmentOptions[number]["id"];
export type LocationMode = "Home" | "Gym" | "Both";
export type SessionLocation = "Home" | "Gym";
export type LoadEntryMethod = "bodyweight" | "per-hand" | "total-load" | "unmeasured-load";

export type EquipmentAlternative = {
  id: string;
  forExerciseId: string;
  name: string;
  equipment: EquipmentId[];
  setupRequirements: string[];
  precautions: string[];
  primaryMuscles: MuscleId[];
  secondaryMuscles: MuscleId[];
  searchTerms: string;
  loadEntry: LoadEntryMethod;
  reviewed: boolean;
};

export const equipmentAlternatives: readonly EquipmentAlternative[] = [
  { id: "backpack-squat", forExerciseId: "goblet-squat", name: "Backpack squat", equipment: ["weighted-backpack"], setupRequirements: ["Use a secure backpack with the load close to your body.", "Keep the backpack closed and avoid overhead or swinging movements."], precautions: ["Use an unmeasured load unless you know its total weight.", "Stop if the pack shifts or strains your shoulders."], primaryMuscles: ["quadriceps", "glutes"], secondaryMuscles: ["hamstrings", "core"], searchTerms: "backpack squat beginner technique", loadEntry: "unmeasured-load", reviewed: true },
  { id: "kettlebell-goblet-squat", forExerciseId: "goblet-squat", name: "Kettlebell goblet squat", equipment: ["kettlebell"], setupRequirements: ["Hold one kettlebell close to your chest with both hands."], precautions: ["Use a load you can control without leaning or rushing."], primaryMuscles: ["quadriceps", "glutes"], secondaryMuscles: ["hamstrings", "core"], searchTerms: "kettlebell goblet squat beginner technique", loadEntry: "total-load", reviewed: true },
  { id: "backpack-row", forExerciseId: "dumbbell-row", name: "Backpack row", equipment: ["weighted-backpack"], setupRequirements: ["Use a closed, secure backpack and support one hand on a stable surface."], precautions: ["Keep the load close; do not swing or use an unstable support."], primaryMuscles: ["upper-back", "biceps"], secondaryMuscles: ["lower-back", "core"], searchTerms: "backpack row beginner technique", loadEntry: "unmeasured-load", reviewed: true },
  { id: "kettlebell-row", forExerciseId: "dumbbell-row", name: "Kettlebell row", equipment: ["kettlebell"], setupRequirements: ["Support one hand on a stable surface and row with the other hand."], precautions: ["Keep your back comfortable and use a controllable load."], primaryMuscles: ["upper-back", "biceps"], secondaryMuscles: ["lower-back", "core"], searchTerms: "kettlebell row beginner technique", loadEntry: "per-hand", reviewed: true },
  { id: "band-row", forExerciseId: "dumbbell-row", name: "Band row", equipment: ["resistance-bands"], setupRequirements: ["Secure the band safely at about chest height or around the feet."], precautions: ["Check the band and anchor before each set; never use a damaged band."], primaryMuscles: ["upper-back", "biceps"], secondaryMuscles: ["lower-back", "core"], searchTerms: "resistance band row beginner technique", loadEntry: "unmeasured-load", reviewed: true },
  { id: "chair-squat", forExerciseId: "goblet-squat", name: "Chair squat", equipment: ["stable-support"], setupRequirements: ["Use a sturdy chair that does not slide and leave room to stand."], precautions: ["Do not use a folding, wheeled or unstable chair."], primaryMuscles: ["quadriceps", "glutes"], secondaryMuscles: ["hamstrings", "core"], searchTerms: "chair squat beginner technique", loadEntry: "bodyweight", reviewed: true },
  { id: "wall-push-up", forExerciseId: "incline-push-up", name: "Wall push-up", equipment: ["stable-support"], setupRequirements: ["Use a secure wall at chest height and clear the floor around you."], precautions: ["Do not use a loose panel or unstable surface."], primaryMuscles: ["chest", "triceps"], secondaryMuscles: ["shoulders", "core"], searchTerms: "wall push up beginner technique", loadEntry: "bodyweight", reviewed: true },
  { id: "supported-bridge", forExerciseId: "glute-bridge", name: "Supported bridge", equipment: ["bodyweight"], setupRequirements: ["Lie on a comfortable surface with feet flat and knees bent."], precautions: ["Use a smaller range if your back feels uncomfortable."], primaryMuscles: ["glutes"], secondaryMuscles: ["core", "hamstrings"], searchTerms: "supported glute bridge beginner technique", loadEntry: "bodyweight", reviewed: true },
  { id: "heel-tap", forExerciseId: "dead-bug", name: "Heel tap", equipment: ["bodyweight"], setupRequirements: ["Lie on your back with knees bent and keep the floor clear."], precautions: ["Stop the range before your back arches."], primaryMuscles: ["core"], secondaryMuscles: ["glutes"], searchTerms: "dead bug heel tap beginner technique", loadEntry: "bodyweight", reviewed: true },
];

export function equipmentLabel(id: EquipmentId) { return homeEquipmentOptions.find(option => option.id === id)?.label || id; }
export function getEquipmentAlternatives(exerciseId: string) { return equipmentAlternatives.filter(alternative => alternative.forExerciseId === exerciseId); }
export function getLoadEntryMethod(exerciseId: string): LoadEntryMethod { return equipmentAlternatives.find(alternative => alternative.id === exerciseId)?.loadEntry || (exerciseId === "dead-bug" || exerciseId === "heel-tap" || exerciseId.includes("push-up") || exerciseId.includes("bridge") || exerciseId === "chair-squat" ? "bodyweight" : "per-hand"); }
