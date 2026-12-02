/**
 * Formunio's starting progression policy.
 *
 * These are transparent product heuristics, not clinical thresholds or a
 * promise that a user should progress. Missing or uncertain feedback is
 * intentionally treated as insufficient evidence for an increase.
 */
export const TRAINING_RULES_VERSION = "formunio-starting-policy-1";

export type EffortFeedback = "0" | "1" | "2" | "3" | "4+" | "not-sure";
export type TechniqueFeedback = "controlled" | "breakdown" | "not-sure";
export type WellbeingFeedback = "okay" | "pain" | "unwell" | "not-sure";
export type TrainingStage = "beginner" | "intermediate" | "advanced" | "expert";

export type SetProgressionInput = {
  plannedReps: number | null;
  actualReps: number | null;
  upperReps: number | null;
  effort?: EffortFeedback;
  technique?: TechniqueFeedback;
  wellbeing?: WellbeingFeedback;
  completed: boolean;
};

export type ProgressionSuggestion = {
  kind: "maintain" | "reps" | "load" | "reduce" | "stop";
  title: string;
  reason: string;
  inputSummary: string;
  rulesVersion: string;
  sourceAnchor: string;
};

export const progressionReferences = {
  currentReview: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12965823/",
  comparablePerformance: "https://pubmed.ncbi.nlm.nih.gov/37036795/",
};

const summary = (input: SetProgressionInput) => [
  `planned ${input.plannedReps ?? "unknown"}`,
  `actual ${input.actualReps ?? "unknown"}`,
  `effort ${input.effort ?? "not recorded"}`,
  `technique ${input.technique ?? "not recorded"}`,
  `wellbeing ${input.wellbeing ?? "not recorded"}`,
].join("; ");

export function evaluateSet(input: SetProgressionInput): ProgressionSuggestion {
  const inputSummary = summary(input);
  const base = { inputSummary, rulesVersion: TRAINING_RULES_VERSION, sourceAnchor: "/research#rir-2023" };

  if (input.wellbeing === "pain" || input.wellbeing === "unwell") {
    return { ...base, kind: "stop", title: "Pause this movement", reason: "Pain or feeling unwell suppresses progression. Consider stopping, reducing, or skipping this movement; Formunio does not diagnose the cause." };
  }
  if (input.technique === "breakdown") {
    return { ...base, kind: "reduce", title: "Keep the next target lighter", reason: "You marked technique breakdown, so this starting policy does not suggest an increase. Consider fewer repetitions, a lighter load, or stopping." };
  }
  if (!input.completed || input.plannedReps === null || input.actualReps === null || input.actualReps < input.plannedReps) {
    return { ...base, kind: "maintain", title: "Keep this target", reason: "The target was not clearly completed, so the conservative default is to maintain it and review how the next session feels." };
  }
  if (input.effort === "not-sure" || !input.effort || input.technique !== "controlled" || input.wellbeing !== "okay") {
    return { ...base, kind: "maintain", title: "Keep this target", reason: "A clear, controlled effort signal is missing. Formunio will not infer readiness to increase from an unrecorded or uncertain response." };
  }
  if ((input.effort === "0" || input.effort === "1") && input.upperReps !== null && input.plannedReps < input.upperReps) {
    return { ...base, kind: "reps", title: "Consider one extra repetition", reason: "This set was reported as easy and controlled with no adverse feedback. If you choose it, keep the increase within the programmed range; keeping the current target is also fine." };
  }
  return { ...base, kind: "maintain", title: "Keep this target", reason: "The recorded effort does not meet Formunio's starting policy for a cautious increase. Maintenance remains a valid choice." };
}

export type StageReviewInput = {
  stage: TrainingStage;
  comparableSessions: number;
  metUpperTarget: boolean;
  suitableTechnique: boolean;
  recoveryOkay: boolean;
  preference: "stay" | "consider-next" | "move-back";
  suggestionsEnabled: boolean;
};

export type StageReview = {
  recommendation: "stay" | "consider-next" | "move-back" | "disabled";
  title: string;
  reason: string;
  rulesVersion: string;
  inputSummary: string;
};

export function reviewTrainingStage(input: StageReviewInput): StageReview {
  const inputSummary = `${input.comparableSessions} comparable sessions; upper target ${input.metUpperTarget ? "met" : "not met"}; technique ${input.suitableTechnique ? "suitable" : "uncertain"}; recovery ${input.recoveryOkay ? "okay" : "not okay"}; preference ${input.preference}`;
  if (!input.suggestionsEnabled) return { recommendation: "disabled", title: "Suggestions are off", reason: "You can keep training at your current stage without progression prompts.", rulesVersion: TRAINING_RULES_VERSION, inputSummary };
  if (input.preference === "move-back") return { recommendation: "move-back", title: "Consider moving back a stage", reason: "Your preference is the deciding input. This is an option, not a judgement.", rulesVersion: TRAINING_RULES_VERSION, inputSummary };
  if (input.preference === "stay" || input.comparableSessions < 2 || !input.metUpperTarget || !input.suitableTechnique || !input.recoveryOkay) return { recommendation: "stay", title: "Stay at this stage", reason: "Repeated comparable performance, recovery, and suitable technique feedback are not all present. Staying is a sound choice.", rulesVersion: TRAINING_RULES_VERSION, inputSummary };
  return { recommendation: "consider-next", title: "Consider reviewing the next stage", reason: "Several comparable sessions meet the current upper target with suitable technique and recovery. Review what would change before accepting.", rulesVersion: TRAINING_RULES_VERSION, inputSummary };
}
