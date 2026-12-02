import type { MuscleId } from "@/lib/exercises";


export type BodyIllustrationVariant = "neutral" | "feminine" | "masculine";

const labels: Record<MuscleId, string> = {
  chest: "Chest", shoulders: "Shoulders", triceps: "Back of arms", "upper-back": "Upper back", "lower-back": "Lower back", biceps: "Front of arms", core: "Core", glutes: "Glutes", quadriceps: "Thighs", hamstrings: "Back of thighs", calves: "Calves",
};

const regionClass = (id: MuscleId, primary: MuscleId[], secondary: MuscleId[]) => primary.includes(id) ? "fill-[var(--diagram-primary)] stroke-[var(--diagram-outline)]" : secondary.includes(id) ? "fill-[var(--diagram-secondary)] stroke-[var(--diagram-outline)]" : "fill-[var(--diagram-neutral)] stroke-[var(--diagram-outline)]";

function Figure({ side, variant, primary, secondary }: { side: "front" | "back"; variant: BodyIllustrationVariant; primary: MuscleId[]; secondary: MuscleId[] }) {
  const cls = (id: MuscleId) => regionClass(id, primary, secondary);
  const silhouette = variant === "masculine" ? "M50 34c-5 2-11 7-15 14l-7 29c-1 4 2 7 6 7h4l3 35 4 15-4 28-6 47c0 3 2 5 5 5h7l3-47 3 35h7l3-35 3 47h7c3 0 5-2 5-5l-6-47-4-28 4-15 3-35h4c4 0 7-3 6-7l-7-29c-4-7-10-12-15-14z" : variant === "feminine" ? "M52 34c-5 2-10 7-13 14l-8 29c-1 4 2 7 6 7h4l3 35 5 15-5 28-5 47c0 3 2 5 5 5h7l3-47 3 35h7l3-35 3 47h7c3 0 5-2 5-5l-5-47-5-28 5-15 3-35h4c4 0 7-3 6-7l-8-29c-3-7-8-12-13-14z" : "M51 34c-5 2-10 7-14 14l-7 29c-1 4 2 7 6 7h4l3 35 4 15-4 28-6 47c0 3 2 5 5 5h7l3-47 3 35h7l3-35 3 47h7c3 0 5-2 5-5l-6-47-4-28 4-15 3-35h4c4 0 7-3 6-7l-7-29c-4-7-9-12-14-14z";
  return <svg role="img" aria-label={`${side} ${variant} body illustration`} viewBox="0 0 120 240" className="h-52 w-28 max-w-full sm:h-60 sm:w-32" data-variant={variant}>
    <title>{`${side} muscle emphasis illustration`}</title>
    <circle cx="60" cy="20" r="12" className="fill-[var(--diagram-neutral)] stroke-[var(--diagram-outline)] stroke-[1.5]" />
    <path d="M54 31h12l3 9-9 7-9-7z" className="fill-[var(--diagram-neutral)] stroke-[var(--diagram-outline)] stroke-[1.5]" />
    <path d={silhouette} className="fill-[var(--diagram-neutral)] stroke-[var(--diagram-outline)] stroke-[1.5]" />
    {side === "front" ? <>
      <path id="front-shoulders" data-muscle="shoulders" aria-label="Shoulders" d="M43 43c-5 2-9 6-10 11l10 8 9-8-2-9zM77 43c5 2 9 6 10 11l-10 8-9-8 2-9z" className={cls("shoulders")} />
      <path id="front-chest" data-muscle="chest" aria-label="Chest" d="M49 48c4-3 8-3 11 1v18c-6 3-11 2-16-2l2-12zM71 48c-4-3-8-3-11 1v18c6 3 11 2 16-2l-2-12z" className={cls("chest")} />
      <path id="front-biceps" data-muscle="biceps" aria-label="Front of arms" d="M37 59c3-2 6 0 7 4l-3 22-7-1-1-14zM83 59c-3-2-6 0-7 4l3 22 7-1 1-14z" className={cls("biceps")} />
      <path id="front-triceps" data-muscle="triceps" aria-label="Back of arms" d="M34 82l7 1-2 20-7-1zM86 82l-7 1 2 20 7-1z" className={cls("triceps")} />
      <path id="front-core" data-muscle="core" aria-label="Core" d="M49 70c4 2 7 3 11 3s7-1 11-3l2 49c-4 5-8 7-13 7s-9-2-13-7z" className={cls("core")} />
      <path id="front-quadriceps" data-muscle="quadriceps" aria-label="Thighs" d="M48 124c4 2 8 3 12 3v49c-5 4-9 4-14 0l-3-29zM72 124c-4 2-8 3-12 3v49c5 4 9 4 14 0l3-29z" className={cls("quadriceps")} />
      <path id="front-calves" data-muscle="calves" aria-label="Calves" d="M45 176c4 2 7 2 12 0l-2 37c-3 4-7 5-11 2zM75 176c-4 2-7 2-12 0l2 37c3 4 7 5 11 2z" className={cls("calves")} />
    </> : <>
      <path id="back-shoulders" data-muscle="shoulders" aria-label="Shoulders" d="M43 43c-5 2-9 6-10 11l10 8 9-8-2-9zM77 43c5 2 9 6 10 11l-10 8-9-8 2-9z" className={cls("shoulders")} />
      <path id="back-triceps" data-muscle="triceps" aria-label="Back of arms" d="M34 58l8 1-3 44-7-1zM86 58l-8 1 3 44 7-1z" className={cls("triceps")} />
      <path id="back-upper-back" data-muscle="upper-back" aria-label="Upper back" d="M48 48c4 4 8 6 12 6s8-2 12-6l6 13-7 43-11 8-11-8-7-43z" className={cls("upper-back")} />
      <path id="back-lower-back" data-muscle="lower-back" aria-label="Lower back" d="M51 108l9 4 9-4 3 18c-4 5-8 7-12 7s-8-2-12-7z" className={cls("lower-back")} />
      <path id="back-glutes" data-muscle="glutes" aria-label="Glutes" d="M47 126c4 2 8 4 13 4s9-2 13-4l2 25c-5 7-10 10-15 10s-10-3-15-10z" className={cls("glutes")} />
      <path id="back-hamstrings" data-muscle="hamstrings" aria-label="Back of thighs" d="M46 151c5 5 9 7 14 7v18c-3 5-7 7-12 4l-6-9zM74 151c-5 5-9 7-14 7v18c3 5 7 7 12 4l6-9z" className={cls("hamstrings")} />
      <path id="back-calves" data-muscle="calves" aria-label="Calves" d="M45 176c4 2 7 2 12 0l-2 37c-3 4-7 5-11 2zM75 176c-4 2-7 2-12 0l2 37c3 4 7 5 11 2z" className={cls("calves")} />
    </>}
  </svg>;
}

export function MuscleDiagram({ primary, secondary, compact = false, variant = "neutral", expandable = false }: { primary: MuscleId[]; secondary: MuscleId[]; compact?: boolean; variant?: BodyIllustrationVariant; expandable?: boolean }) {
  const names = (items: MuscleId[]) => items.map(item => labels[item]).join(", ");
  return <div className={compact ? "rounded-xl border border-border bg-surfaceMuted p-3" : "rounded-xl border border-border bg-surface p-4"}>
    <div className="flex flex-wrap items-center justify-between gap-2"><div><p className="text-sm font-bold text-text">Muscles worked</p><p className="text-xs text-textMuted">General emphasis only — not measured activation, appearance or body-fat distribution.</p></div><div className="flex gap-3 text-xs text-textMuted" aria-label="Muscle emphasis legend"><span><i className="mr-1 inline-block h-2.5 w-2.5 rounded-full bg-[var(--diagram-primary)]" />Main</span><span><i className="mr-1 inline-block h-2.5 w-2.5 rounded-full bg-[var(--diagram-secondary)]" />Also works</span><span><i className="mr-1 inline-block h-2.5 w-2.5 rounded-full bg-[var(--diagram-neutral)] ring-1 ring-[var(--diagram-outline)]" />Not highlighted</span></div></div>
    <div className={(expandable ? "group " : "") + "mt-3 flex justify-center gap-4 overflow-x-auto"}><div className="text-center"><Figure side="front" variant={variant} primary={primary} secondary={secondary} /><p className="text-xs text-textMuted">Front</p></div><div className="text-center"><Figure side="back" variant={variant} primary={primary} secondary={secondary} /><p className="text-xs text-textMuted">Back</p></div></div>
    <div className="mt-3 grid gap-1 text-xs leading-5"><p><strong>Main muscles:</strong> {names(primary) || "Not specified"}</p><p className="text-textMuted"><strong>Also works:</strong> {names(secondary) || "Not specified"}</p></div>
  </div>;
}
