export type ExerciseVideo = {
  title: string;
  publisher: string;
  url: string;
  checkedAt: string;
};

export type MuscleId = "chest" | "shoulders" | "triceps" | "upper-back" | "lower-back" | "biceps" | "core" | "glutes" | "quadriceps" | "hamstrings" | "calves";

export type ExerciseGuidance = {
  id: string;
  name: string;
  equipment: string;
  summary: string;
  setup: string[];
  movement: string[];
  breathing: string;
  pacing: string;
  commonMistakes: string[];
  easierVariation: string;
  primaryMuscles: MuscleId[];
  secondaryMuscles: MuscleId[];
  movementPattern: string;
  anatomySource: { publisher: string; url: string; checkedAt: string };
  source: { publisher: string; url: string; checkedAt: string };
  video: ExerciseVideo | null;
  challengeEligibility?: { eligible: boolean; reason: string; eligibleEquipment: string[]; stoppingMethod: string; reviewedAt: string };
};

const checkedAt = "2026-11-08";
const ace = "https://www.acefitness.org";
const clevelandClinicPushUp = "https://health.clevelandclinic.org/how-to-do-a-push-up";
const aceExerciseLibrary = `${ace}/resources/everyone/exercise-library/`;
const anatomySource = { publisher: "American Council on Exercise exercise library", url: aceExerciseLibrary, checkedAt };

export const exerciseCatalogue: readonly ExerciseGuidance[] = [
  {
    id: "goblet-squat", name: "Goblet squat", equipment: "Dumbbell or backpack",
    summary: "A steady squat holding one load close to your chest.",
    setup: ["Stand with feet about shoulder-width apart.", "Hold the dumbbell or backpack vertically at your chest, elbows close to your ribs.", "Brace gently and keep your gaze ahead."],
    movement: ["Sit your hips back and bend through your hips and knees.", "Lower only as far as you can keep your feet grounded and torso comfortable.", "Press through both feet to stand tall without locking your knees."],
    breathing: "Inhale as you lower; exhale as you stand.", pacing: "Move smoothly and pause briefly at the bottom if it feels controlled.",
    commonMistakes: ["Letting the knees collapse inward.", "Rounding the back or dropping the chest.", "Rushing the lowering phase."],
    easierVariation: "Chair squat", primaryMuscles: ["quadriceps", "glutes"], secondaryMuscles: ["hamstrings", "core"], movementPattern: "Squat", anatomySource, source: { publisher: "American Council on Exercise", url: `${ace}/resources/everyone/exercise-library/362/goblet-squat/`, checkedAt }, video: null, challengeEligibility: { eligible: true, reason: "Reviewed for a close-to-body dumbbell or kettlebell setup with a clear stop before technique changes.", eligibleEquipment: ["dumbbell", "kettlebell"], stoppingMethod: "Stop when another controlled squat is no longer possible.", reviewedAt: checkedAt },
  },
  {
    id: "incline-push-up", name: "Incline push-up", equipment: "Counter or bench",
    summary: "A push-up against a raised surface so you can build control gradually.",
    setup: ["Place hands on a stable counter or bench, slightly wider than your shoulders.", "Walk feet back until your body forms one long line.", "Keep your hands under or just outside your shoulders."],
    movement: ["Bend your elbows close to your sides and lower your chest toward the surface.", "Keep your ribs and hips moving together rather than letting your middle sag.", "Press the surface away to return to the start."],
    breathing: "Inhale as you lower; exhale as you press away.", pacing: "Use a slow, even lower and a smooth press.",
    commonMistakes: ["Letting the hips sag or pike.", "Flaring the elbows wide.", "Using an unstable surface."],
    easierVariation: "Wall push-up", primaryMuscles: ["chest", "triceps"], secondaryMuscles: ["shoulders", "core"], movementPattern: "Push", anatomySource, source: { publisher: "Cleveland Clinic", url: clevelandClinicPushUp, checkedAt }, video: { title: "How To Do a Push-up (Plus Ways To Mix It Up)", publisher: "Cleveland Clinic", url: clevelandClinicPushUp, checkedAt },
  },
  {
    id: "dumbbell-row", name: "Dumbbell row", equipment: "Dumbbell or backpack",
    summary: "A supported pull that trains a steady back position and controlled shoulder movement.",
    setup: ["Support one hand on a sturdy chair or bench and step the opposite foot back.", "Hold the dumbbell or backpack in the free hand with the arm hanging down.", "Keep your back flat and shoulders level."],
    movement: ["Pull your elbow toward your ribs without twisting your torso.", "Pause when the elbow reaches your comfortable end range.", "Lower the load slowly until the arm is long again."],
    breathing: "Exhale as you pull; inhale as you lower.", pacing: "Pause at the top and take two seconds to lower.",
    commonMistakes: ["Rotating the torso to lift higher.", "Shrugging the shoulder toward the ear.", "Rounding the lower back."],
    easierVariation: "Band row", primaryMuscles: ["upper-back", "biceps"], secondaryMuscles: ["lower-back", "core"], movementPattern: "Pull", anatomySource, source: { publisher: "American Council on Exercise", url: `${ace}/resources/everyone/exercise-library/126/single-arm-row/`, checkedAt }, video: null, challengeEligibility: { eligible: true, reason: "Reviewed for a supported dumbbell setup with a stable support and a clear stop before torso rotation.", eligibleEquipment: ["dumbbell", "kettlebell"], stoppingMethod: "Stop when another controlled row is no longer possible without twisting or shrugging.", reviewedAt: checkedAt },
  },
  {
    id: "glute-bridge", name: "Glute bridge", equipment: "None",
    summary: "A floor-based hip lift with a gentle brace and controlled range.",
    setup: ["Lie on your back with knees bent and feet flat, about hip-width apart.", "Place arms by your sides and gently brace your abdomen.", "Keep your heels close enough that you can press through them."],
    movement: ["Press through your heels and squeeze your glutes to lift your hips.", "Stop before your ribs flare or your low back arches.", "Lower slowly until your hips are resting, then repeat."],
    breathing: "Exhale as you lift; inhale as you lower.", pacing: "Pause for one calm count at the top and avoid bouncing.",
    commonMistakes: ["Pushing the hips too high and arching the back.", "Letting the knees fall inward.", "Driving from the toes instead of the heels."],
    easierVariation: "Supported bridge", primaryMuscles: ["glutes", "hamstrings"], secondaryMuscles: ["core", "quadriceps"], movementPattern: "Hip extension", anatomySource, source: { publisher: "American Council on Exercise", url: `${ace}/resources/everyone/exercise-library/49/glute-bridge/`, checkedAt }, video: null,
  },
  {
    id: "dead-bug", name: "Dead bug", equipment: "None",
    summary: "A slow floor exercise for coordinating opposite arm and leg movement while keeping the trunk steady.",
    setup: ["Lie on your back with knees bent and feet flat.", "Lift arms toward the ceiling and bring knees over hips when ready.", "Keep your ribs relaxed and gently brace without holding your breath."],
    movement: ["Slowly lower one heel and the opposite hand toward the floor.", "Stop before your back arches away from the floor.", "Return to the start and alternate sides."],
    breathing: "Breathe normally; exhale during the reach and inhale as you return.", pacing: "Move slowly enough to keep the pelvis quiet throughout.",
    commonMistakes: ["Arching the back as the limbs lower.", "Moving both sides too quickly.", "Holding the breath or lifting the ribs."],
    easierVariation: "Heel tap", primaryMuscles: ["core"], secondaryMuscles: ["glutes"], movementPattern: "Anti-extension", anatomySource, source: { publisher: "American Council on Exercise", url: `${ace}/resources/everyone/exercise-library/147/supine-dead-bug/`, checkedAt }, video: null,
  },
  {
    id: "chair-squat", name: "Chair squat", equipment: "Stable chair",
    summary: "A supported squat to a chair that gives you a clear depth target.",
    setup: ["Place a sturdy chair behind you and stand with feet about shoulder-width apart.", "Reach arms forward or hold them across your chest.", "Keep the chair still and leave space to stand comfortably."],
    movement: ["Send your hips back and bend your knees toward the chair.", "Lightly touch the chair without dropping into it.", "Press through your feet to stand tall."],
    breathing: "Inhale down; exhale up.", pacing: "Lower for two counts and stand smoothly.", commonMistakes: ["Sitting heavily onto the chair.", "Knees collapsing inward."], easierVariation: "Use a higher seat or reduce the range.", primaryMuscles: ["quadriceps", "glutes"], secondaryMuscles: ["hamstrings", "core"], movementPattern: "Squat", anatomySource, source: { publisher: "Mayo Clinic", url: "https://www.mayoclinic.org/healthy-lifestyle/fitness/multimedia/squat/vid-20084682", checkedAt }, video: null,
  },
  {
    id: "wall-push-up", name: "Wall push-up", equipment: "Wall",
    summary: "The most supported push-up variation, performed standing at a wall.",
    setup: ["Place hands on a wall at chest height.", "Step back until your arms are straight and your body is gently inclined.", "Keep feet grounded and body in one line."],
    movement: ["Bend elbows to bring your chest toward the wall.", "Keep elbows angled down rather than flaring wide.", "Press the wall away to return."],
    breathing: "Inhale toward the wall; exhale away.", pacing: "Use a slow, quiet range you can repeat.", commonMistakes: ["Bending at the hips.", "Letting the head lead the movement."], easierVariation: "Stand closer to the wall.", primaryMuscles: ["chest", "triceps"], secondaryMuscles: ["shoulders", "core"], movementPattern: "Push", anatomySource, source: { publisher: "Cleveland Clinic", url: clevelandClinicPushUp, checkedAt }, video: null,
  },
  {
    id: "band-row", name: "Band row", equipment: "Resistance band",
    summary: "A standing or seated pull using a resistance band and a steady torso.",
    setup: ["Secure the band safely at about chest height or hold it around the feet.", "Start with arms long and shoulders relaxed.", "Set a tall posture with ribs stacked over hips."],
    movement: ["Pull the handles or band toward your ribs.", "Pause while gently drawing shoulder blades back and down.", "Return under control without letting the band snap."],
    breathing: "Exhale as you pull; inhale as you return.", pacing: "Take two seconds to return the band.", commonMistakes: ["Shrugging the shoulders.", "Leaning back to create momentum."], easierVariation: "Use a lighter band or shorten the range.", primaryMuscles: ["upper-back", "biceps"], secondaryMuscles: ["lower-back", "core"], movementPattern: "Pull", anatomySource, source: { publisher: "American Council on Exercise", url: `${ace}/resources/everyone/exercise-library/126/single-arm-row/`, checkedAt }, video: null,
  },
  {
    id: "supported-bridge", name: "Supported bridge", equipment: "None",
    summary: "A smaller-range bridge that keeps the lift comfortable and controlled.",
    setup: ["Lie on your back with knees bent and feet flat.", "Place a folded towel under the back of your pelvis only if it feels stable.", "Gently brace and keep your ribs relaxed."],
    movement: ["Press through the heels to lift the hips a small amount.", "Pause before the low back starts to arch.", "Lower slowly and reset between repetitions."],
    breathing: "Exhale to lift; inhale to lower.", pacing: "Use a short range and steady tempo.", commonMistakes: ["Forcing a high lift.", "Pushing through the toes."], easierVariation: "Practice a small pelvic tilt without lifting.", primaryMuscles: ["glutes", "hamstrings"], secondaryMuscles: ["core", "quadriceps"], movementPattern: "Hip extension", anatomySource, source: { publisher: "American Council on Exercise", url: `${ace}/resources/everyone/exercise-library/49/glute-bridge/`, checkedAt }, video: null,
  },
  {
    id: "heel-tap", name: "Heel tap", equipment: "None",
    summary: "A simpler dead-bug variation that keeps one foot grounded at a time.",
    setup: ["Lie on your back with knees bent and feet flat.", "Brace gently and keep your back comfortable against the floor.", "Keep arms by your sides or reach them toward the ceiling."],
    movement: ["Lift one foot and tap the heel lightly down.", "Return the foot without letting the pelvis tip.", "Alternate sides at a slow, even pace."],
    breathing: "Breathe normally and exhale on each tap.", pacing: "Keep the tap light and pause if the back arches.", commonMistakes: ["Moving from the hips instead of the trunk.", "Rushing the alternating pattern."], easierVariation: "Tap closer to the body or keep both feet down.", primaryMuscles: ["core"], secondaryMuscles: ["glutes"], movementPattern: "Anti-extension", anatomySource, source: { publisher: "American Council on Exercise", url: `${ace}/resources/everyone/exercise-library/147/supine-dead-bug/`, checkedAt }, video: null,
  },
  {
    id: "backpack-squat", name: "Backpack squat", equipment: "Secure weighted backpack",
    summary: "A close-to-body squat using a secure backpack as an unmeasured load.", setup: ["Use a closed backpack that sits securely against your chest or upper back.", "Stand with feet about shoulder-width apart and keep the load close."], movement: ["Sit your hips back and bend through your hips and knees.", "Press through both feet to stand tall without letting the backpack shift."], breathing: "Inhale as you lower; exhale as you stand.", pacing: "Move slowly enough to keep the load stable.", commonMistakes: ["Using a loose or overloaded backpack.", "Letting the load pull you forward."], easierVariation: "Chair squat", primaryMuscles: ["quadriceps", "glutes"], secondaryMuscles: ["hamstrings", "core"], movementPattern: "Squat", anatomySource, source: { publisher: "American Council on Exercise", url: `${ace}/resources/everyone/exercise-library/362/goblet-squat/`, checkedAt }, video: null,
  },
  {
    id: "kettlebell-goblet-squat", name: "Kettlebell goblet squat", equipment: "Kettlebell",
    summary: "A goblet squat with one kettlebell held close to the chest.", setup: ["Hold one kettlebell by the handle or horns at chest height.", "Keep elbows close and feet grounded."], movement: ["Lower with control while keeping the kettlebell close.", "Stand by pressing through both feet."], breathing: "Inhale down; exhale up.", pacing: "Use a steady range you can control.", commonMistakes: ["Letting the kettlebell pull the chest down.", "Rushing the bottom position."], easierVariation: "Chair squat", primaryMuscles: ["quadriceps", "glutes"], secondaryMuscles: ["hamstrings", "core"], movementPattern: "Squat", anatomySource, source: { publisher: "American Council on Exercise", url: `${ace}/resources/everyone/exercise-library/362/goblet-squat/`, checkedAt }, video: null,
  },
  {
    id: "backpack-row", name: "Backpack row", equipment: "Secure weighted backpack",
    summary: "A supported row using a closed backpack as an unmeasured load.", setup: ["Use a closed backpack with the load held close and a stable chair or counter for support.", "Hinge gently with a comfortable, flat back."], movement: ["Pull the backpack toward your ribs without twisting.", "Lower it slowly until your arm is long again."], breathing: "Exhale as you pull; inhale as you lower.", pacing: "Pause briefly at the top and lower slowly.", commonMistakes: ["Using an unstable support.", "Swinging the backpack or rounding the back."], easierVariation: "Band row", primaryMuscles: ["upper-back", "biceps"], secondaryMuscles: ["lower-back", "core"], movementPattern: "Pull", anatomySource, source: { publisher: "American Council on Exercise", url: `${ace}/resources/everyone/exercise-library/126/single-arm-row/`, checkedAt }, video: null,
  },
  {
    id: "kettlebell-row", name: "Kettlebell row", equipment: "Kettlebell",
    summary: "A supported single-arm row with a kettlebell.", setup: ["Support one hand on a stable chair or counter.", "Hold the kettlebell in the opposite hand with a comfortable hinge."], movement: ["Pull the elbow toward your ribs without twisting.", "Lower the kettlebell slowly and keep the support stable."], breathing: "Exhale as you pull; inhale as you lower.", pacing: "Pause at the top and take two counts to lower.", commonMistakes: ["Shrugging the shoulder.", "Using an unstable support or twisting to lift."], easierVariation: "Band row", primaryMuscles: ["upper-back", "biceps"], secondaryMuscles: ["lower-back", "core"], movementPattern: "Pull", anatomySource, source: { publisher: "American Council on Exercise", url: `${ace}/resources/everyone/exercise-library/126/single-arm-row/`, checkedAt }, video: null,
  },
];

export function getExerciseGuidance(idOrName: string | undefined) {
  if (!idOrName) return exerciseCatalogue[0];
  const normalized = idOrName.toLowerCase().trim();
  return exerciseCatalogue.find(exercise => exercise.id === normalized || exercise.name.toLowerCase() === normalized) || exerciseCatalogue[0];
}

export function getExerciseSearchQuery(guidance: ExerciseGuidance) {
  const equipment = guidance.equipment === "None" || guidance.equipment.includes(" or ") ? "" : guidance.equipment;
  return [guidance.name, equipment, "beginner technique"].filter(Boolean).join(" ");
}

export function getExerciseSearchUrl(guidance: ExerciseGuidance) {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(getExerciseSearchQuery(guidance))}`;
}
