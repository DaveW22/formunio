export type CardioActivityType = "Walking" | "Running" | "Cycling" | "Stationary cycling" | "Swimming" | "Rowing" | "Elliptical" | "Dancing" | "Other";
export type CardioEffort = "easy" | "moderate" | "vigorous" | "not-sure";
export type ActivitySource = "manual" | "imported";

/** Shared boundary for future provider adapters. No provider SDK is used today. */
export type ActivityRecord = {
  ownerId: string;
  id: string;
  activityType: CardioActivityType;
  startAt: string;
  endAt: string;
  timezone: string;
  durationMinutes: number;
  distance?: { value: number; unit: "km" | "mi" };
  effort?: CardioEffort;
  notes?: string;
  averageHeartRate?: { value: number; unit: "bpm" };
  source: ActivitySource;
  provider?: string;
  externalRecordId?: string;
  importedAt?: string;
  provenance?: string;
  duplicateOfId?: string;
};

export type CardioGoal = { weeklyMinutes: number; updatedAt: string };

export const cardioActivityTypes: CardioActivityType[] = ["Walking", "Running", "Cycling", "Stationary cycling", "Swimming", "Rowing", "Elliptical", "Dancing", "Other"];

export function moderateEquivalentMinutes(activity: ActivityRecord): number {
  if (activity.duplicateOfId || activity.effort === "easy" || activity.effort === "not-sure" || !activity.effort) return 0;
  return activity.effort === "vigorous" ? activity.durationMinutes * 2 : activity.durationMinutes;
}

export function uniqueActivities(records: ActivityRecord[]): ActivityRecord[] {
  return records.filter(record => !record.duplicateOfId);
}

export function activityMinutes(records: ActivityRecord[]): { actual: number; moderateEquivalent: number } {
  return uniqueActivities(records).reduce((total, activity) => ({ actual: total.actual + activity.durationMinutes, moderateEquivalent: total.moderateEquivalent + moderateEquivalentMinutes(activity) }), { actual: 0, moderateEquivalent: 0 });
}

export function createManualActivity(input: Omit<ActivityRecord, "ownerId" | "id" | "source" | "timezone" | "endAt"> & { ownerId?: string; timezone?: string; id?: string; endAt?: string }): ActivityRecord {
  const start = new Date(input.startAt);
  const endAt = input.endAt || new Date(start.getTime() + input.durationMinutes * 60000).toISOString();
  return { ...input, ownerId: input.ownerId || "local-demo", id: input.id || `manual-${Date.now()}`, source: "manual", timezone: input.timezone || Intl.DateTimeFormat().resolvedOptions().timeZone, endAt };
}

export const futureTrackerNotes = [
  "Future imports must ask for consent before connecting and provide permission revocation.",
  "Adapters should use incremental sync, retain provider provenance, and support deletion requests.",
  "A provider record should carry an external record ID; duplicates should link to duplicateOfId rather than inflate totals.",
  "Apple HealthKit and Android Health Connect require platform-specific integrations and are not readable directly by this browser-only app.",
];
