// Program content: schedule, gym sessions, runs and weekly targets.
// Sessions with no blocks are left blank on purpose: name only.
const TYPES = {
  fitness: 'Fitness', gym: 'Gym', activation: 'Activation', mobility: 'Mobility', recovery: 'Recovery',
  team: 'Team training', match: 'Match', skill: 'Technical work', offfeet: 'Conditioning'
};

/* ---------- Gym ---------- */
// kind: w = weighted, b = bodyweight reps, h = timed hold
const lift = (id, name, kind, reps, unit, sets, rest, note) => ({ k: 'lift', id, name, kind, reps, unit, sets, rest, note });
const GYM_A = [
  lift('squat', 'Barbell front squat or goblet squat', 'w', 8, 'reps', 3, 120),
  lift('copen', 'Copenhagen', 'b', 10, 'reps/leg', 2, 120),
  lift('rdl', 'Romanian deadlift', 'w', 8, 'reps', 3, 120),
  lift('split', 'Dumbbell split squat', 'w', 8, 'reps/leg', 3, 120),
  lift('bridge', 'One leg isometric hamstring bridge', 'h', 20, 'secs/leg', 3, 120),
  lift('pull', 'Pull up', 'b', 'AMRAP', 'reps', 3, 120),
  lift('pallof', 'Half-kneeling Pallof press', 'w', 10, 'reps/side', 3, 120)
];
const GYM_B = [
  lift('trap', 'Trap bar deadlift', 'w', 8, 'reps', 3, 120),
  lift('latsq', 'Kettlebell lateral squat', 'w', 8, 'reps/side', 3, 120),
  lift('morning', 'Barbell good morning', 'w', 10, 'reps', 3, 120),
  lift('bulg', 'Dumbbell Bulgarian split squat', 'w', 8, 'reps', 3, 120),
  lift('boxj', 'Box jump to single leg land', 'b', 6, 'reps/leg', 2, 120),
  lift('row', 'Barbell inverted row', 'b', 10, 'reps', 3, 120),
  lift('press', 'Kneeling single-arm shoulder press', 'w', 8, 'reps/side', 3, 120)
];
const CIRCUIT = [
  lift('kbsq', 'Kettlebell squat / overhead press / outward press', 'w', 15, 'reps', 3, 60),
  lift('lunge3', 'Body weight 3-way lunge', 'b', 8, 'reps/leg', 3, 60, 'Forward lunge, 45° lunge, sideways lunge = 1 rep'),
  lift('medpush', 'Medicine ball pushups', 'b', 10, 'reps', 3, 60, '1 hand on the medicine ball, 1 hand on the ground. Roll the ball to the other hand each rep.'),
  lift('sit3', '3 way sit-ups', 'b', 25, 'reps each', 3, 120, 'Sit-up (25), crunch (25), raised leg toe-touches (25)'),
  lift('twist', 'Russian twists', 'b', 25, 'reps/side', 3, 60),
  lift('plank', 'Low plank', 'h', 60, 'secs', 3, 60)
];
// Load steps as a share of the week 1 weight. Weeks 5 and 6 hold at 110%.
const LOAD = [1, 1.04, 1.07, 1.10, 1.10, 1.10];
const loadNote = w => w === 0 ? 'Choose moderate weights. You will build on these loads in the coming weeks.'
  : w < 4 ? `Increase to ${Math.round(LOAD[w] * 100)}% of your week 1 weight.`
  : 'Hold at 110% of your week 1 weight.';

/* ---------- Runs ---------- */
// every/reps with two or more values become a choice. leg = [from, to, label, style] in meters from the 18-yard box line
const RUNS = {
  '1': { name: '45m sprint intervals', cat: 'Sprint interval training', marks: 'Cones at 45m and 65m from the 18-yard box line.', cones: [45, 65],
    target: '5–6s (0–45m), 7–8s (0–65m final rep)', work: [5, 6], every: [20, 30], everyT: '20s or 30s', effort: '100% maximal',
    legs: [[0, 45, 'Sprint 0–45m'], [45, 0, 'Walk back', 'e'], [0, 65, 'Final rep: 0–65m', 'v']],
    how: (r) => ['Stand on the 18-yard box line in a split stance, front foot on the line. Start the clock.', 'Sprint flat out to the 45m cone (5–6s). Slow down gradually past the cone.', 'Walk back to the line and go again when the clock reaches 20s or 30s.', 'On the final rep, keep sprinting through to the 65m cone (7–8s).'],
    cue: 'Explosive exit, forward lean, drive the arms. Every rep is 100%.' },
  '2A': { name: 'Blackhole', cat: 'Short high intensity intervals', marks: 'Cones at 20m and 40m from the 18-yard box line.', cones: [20, 40],
    target: '6–7s', work: [6, 7], every: [20, 30], everyT: '20s or 30s', effort: '100%',
    legs: [[0, 20, 'Sprint'], [20, 0, 'Cut back'], [0, 40, 'Drive hard'], [40, 0, 'Walk back', 'e']],
    how: () => ['Warm up your cutting first: a few 180° turns at building speed.', 'Start on the 18-yard box line. Sprint to the 20m cone, plant and cut.', 'Sprint back to the box line and turn again.', 'Drive hard all the way to the 40m cone. That is one rep (6–7s).', 'Walk back and go again on the 20s or 30s clock.'],
    cue: 'Lower your hips into the cut and push out of it hard. Finish the 40m leg at full speed.' },
  '3B': { name: 'Double trouble', cat: 'Long high intensity intervals', marks: 'Cones at 20m, 40m and 65m from the 18-yard box line.', cones: [20, 40, 65],
    target: '28–32s', work: [28, 32], every: [90, 120], everyT: '90s or 120s', effort: '100%',
    legs: [[0, 20, 'Out to 20m'], [20, 0, 'Back'], [0, 65, 'To 65m'], [65, 40, 'Back to 40m'], [40, 65, 'Finish at 65m']],
    how: () => ['Warm up change of direction first.', 'From the box line, sprint to the 20m cone and back to the start.', 'Turn and sprint to the 65m cone, back to the 40m cone, and finish at the 65m cone (28–32s).', 'Rest until the 90s or 120s mark. Run the next rep in reverse so you turn the other way.'],
    cue: 'Count the legs out loud: 20, back, 65, 40, 65. Losing the sequence costs more than slowing down.' },
  '4A': { name: '100m tempos', cat: 'Short aerobic intervals', marks: 'No cones. Use the two 18-yard box lines, about 72m apart.', cones: [],
    target: '16–18s', work: [16, 18], every: [40, 45], everyT: '40–45s', effort: '75% (tempo)',
    legs: [[0, 72, 'Rep 1: 72m at 75%'], [72, 0, 'Rep 2: back the other way', 'v']],
    how: () => ['Start on the 18-yard box line with a running clock.', 'Run to the far 18-yard box line (about 72m) at 75% effort. Target 16–18s.', 'Ease down and recover until the 40–45s mark.', 'Run the next rep back the other way. Keep alternating direction.'],
    cue: '75% is a smooth, fast stride, not a sprint. Land every rep in the same 16–18s window.' },
  '4B': { name: '20:20 MAS', cat: 'Short aerobic intervals', marks: 'One cone 20m from the far byline.', cones: [68.5],
    target: '20s', work: [20, 20], every: [40], everyT: '40s', effort: '110–120% of MAS', suggested: true,
    legs: [[0, 68.5, 'Rep 1: 20s at 110–120% MAS'], [68.5, 0, 'Rep 2: back to start', 'v']],
    how: () => ['Start on the 18-yard box line with a running clock.', 'Run 20 seconds at 110–120% of your MAS, aiming to reach the cone right on 20s.', 'Stop, turn, and rest for the remaining 20 seconds (20 on, 20 off).', 'Run the next rep back toward the start line. Always early or late? Move the cone.'],
    cue: 'Fast, steady stride held for the full 20 seconds. Same pace every rep.',
    note: 'On a 105m pitch this cone is about 68.5m out (the program quotes about 88m). Set it where you arrive on 20s.' },
  '4C': { name: 'Broken bronco', cat: 'Short aerobic intervals', marks: 'Cones at 20m, 40m and 65m from the 18-yard box line.', cones: [20, 40, 65],
    target: '50–60s', work: [50, 60], every: [120], everyT: '120s', effort: '75%',
    legs: [[0, 20, ''], [20, 0, ''], [0, 40, ''], [40, 0, ''], [0, 65, 'All legs at 75%'], [65, 0, '']],
    how: () => ['Start on the 18-yard box line with a running clock.', 'Run to 20m and back, 40m and back, then 65m and back, all at 75%. That is one rep (50–60s).', 'Finished in under 50 seconds? Do 2 push-ups before the next rep.', 'Rest until the 120s mark, then go again.'],
    cue: 'Hold 75% the whole way. Going out too fast on the 20m leg costs you on the 65m leg.' },
  '4D': { name: '50m returns', cat: 'Short aerobic intervals', marks: 'One cone 65m from the goal line, about 48m beyond the box line.', cones: [48],
    target: '19–21s', work: [19, 21], every: [40, 45], everyT: '40–45s', effort: '75%', suggested: true,
    legs: [[0, 48, 'Out 48m at 75%'], [48, 0, 'Back 48m (96m in total)']],
    how: () => ['Start on the 18-yard box line with a running clock.', 'Run to the cone at 75% effort, turn, and run back to the box line (96m, 19–21s).', 'Rest until the 40–45s mark, then start the next rep.'],
    cue: 'Control the turn: shorten your steps, plant, and accelerate back out.' },
  '4E': { name: 'Mixed intervals 100m/200m', cat: 'Short aerobic intervals', marks: 'No cones. Use the two 18-yard box lines, about 72m apart.', cones: [],
    target: '100m: 16–18s at 75%, 200m: 33–36s at 70%', work: [16, 18], work2: [33, 36], every: [60], everyT: '60s', effort: '75% (100m) / 70% (200m)', suggested: true, seq: true,
    legs: [[0, 72, '0:00 short rep, 72m at 75%'], [72, 0, '1:00 long rep: back...'], [0, 72, '...and out again, 144m at 70%']],
    how: () => ['Start on the 18-yard box line with a running clock.', '0:00, short rep: run to the far box line (about 72m) at 75%. Target 16–18s. Rest until 1:00.', '1:00, long rep: box to box and back (about 144m) at 70%. Target 33–36s. Rest until 2:00.', 'That pair is one sequence. Run 3–4 sequences per set.'],
    cue: 'The long rep is slightly slower (70%). Pace it so you still get real rest before the next minute.' },
  '5A': { name: 'Hard easies', cat: 'Long aerobic intervals', marks: 'No cones. Use the two 18-yard box lines, about 72m apart.', cones: [],
    target: 'Hard: 18–20s, easy: walk/jog 18–20s', work: [18, 20], every: [40], everyT: '40s', effort: 'Hard (controlled) / easy walk-jog', easy: 'Easy walk or jog',
    legs: [[0, 72, 'Hard: 72m in 18–20s'], [72, 58, 'Easy 14m', 'e']],
    how: () => ['Start on the 18-yard box line with a running clock.', 'Hard: run to the far box line (about 72m). Target 18–20s.', 'Easy: walk or jog about 14m back from the far end until the 40s mark.', 'On 40s, run the next hard rep back toward the start. Keep alternating hard and easy.'],
    cue: 'Hard means controlled-hard, not a sprint. Keep moving on the easy part.' },
  '5B': { name: 'Double hard easies', cat: 'Long aerobic intervals', marks: 'No cones. Use the two 18-yard box lines, about 72m apart.', cones: [],
    target: 'Hard: 42–44s, easy: walk/jog 18–20s', work: [42, 44], every: [60], everyT: '60s', effort: 'Hard (controlled) / easy walk-jog', easy: 'Easy walk or jog',
    legs: [[0, 72, 'Hard: length 1'], [72, 0, 'Length 2'], [0, 72, 'Length 3 (42–44s in total)'], [72, 58, 'Easy 14m', 'e']],
    how: () => ['Start on the 18-yard box line with a running clock.', 'Hard: run 3 continuous lengths (out, back, out again; about 200m). Target 42–44s.', 'Easy: walk or jog about 14m back for the rest of the minute.', 'On 60s, start the next hard rep.'],
    cue: 'Even pacing: each of the three lengths should take about 14 seconds.' },
  '5C': { name: '1km repeats', cat: 'Long aerobic intervals', marks: 'No cones. Use the two 18-yard box lines, about 72m apart.', cones: [],
    target: '4:00–4:30 per rep', work: [240, 270], every: [360], everyT: '6 minutes', effort: 'Sustained aerobic pace',
    legs: [[0, 72, 'Length 1'], [72, 0, 'Length 2'], [0, 72, 'Keep going...'], [72, 0, 'Length 10 ends at the start']],
    how: () => ['Start on the 18-yard box line with a running clock.', 'Run box line to box line continuously for 10 lengths (count them). Target 4:00–4:30.', 'Walk and recover until the 6-minute mark (about 90s–2 min rest).', 'Start the next rep on the 6-minute mark.'],
    cue: 'Sustained, conversational-hard pace. Aim for the same time on every rep.',
    note: 'Called 1km, but 10 box-to-box lengths are about 720m. Follow the 10-length, 4:00–4:30 target.' }
};
const run = (r, reps, sets, clock, extra) => ({ k: 'run', id: 'r' + r, r, name: RUNS[r].name, reps, sets, clock, ...extra });

/* ---------- Checklists ---------- */
const task = (id, name, dose, tip, secs) => ({ k: 'task', id, name, dose, tip, secs });
const WARM = cod => [
  task('jog', 'Easy jog'), task('dyn', 'Dynamic mobility'), task('build', 'A few build-up runs'),
  ...(cod ? [task('cod', 'Change of direction', '', 'A few 180° turns at building speed.')] : []),
  task('cones', 'Set all cones and start your GPS unit')
];

/* ---------- Workouts ---------- */
// Card art goes by workout type (ARTOF in app.js). Only upper body gym sets its own with bg.
const GYM_WARM = { name: 'Warm-up', items: [task('act', 'Activation')] };
const warmup = cod => ({ type: 'activation', title: 'Run warm-up', time: '10–15 min', note: 'Do this before every running session.', blocks: [{ name: 'Warm-up', items: WARM(cod) }] });
// 20 sets, each with the program's 2 min rest plus about 45 s of work
const GYM_EST = '~55 min';
// day totals from the run program: warm-up, runs and the gaps between them
const RUN_EST = { 2: ['32–37', '47–53', '64–72', '71–82', '64–75', '74–87'], 4: [0, 0, 0, '13–19', '14–26', '14–26'], 6: ['38–45', '48–56', '53–63', '60–72', '62–77', '70–87'] };
const gymA = w => ({ type: 'gym', title: 'Gym session A', load: w, est: GYM_EST, note: loadNote(w), blocks: [GYM_WARM, { name: 'Power and strength', items: GYM_A }] });
const gymB = w => ({ type: 'gym', title: 'Gym session B', load: w, est: GYM_EST, note: loadNote(w), blocks: [GYM_WARM, { name: 'Power and strength', items: GYM_B }] });
const circuit = () => ({ type: 'gym', title: 'Full circuit', blocks: [GYM_WARM, { name: 'Circuit', items: CIRCUIT }] });
const upper = () => ({ type: 'gym', title: 'Upper body gym', bg: 'upper', est: '75 min', blocks: [GYM_WARM, { name: 'Upper body', items: [] }] });
const mobility = () => ({ type: 'mobility', title: 'Mobility session', blocks: [] });
const recovery = () => ({ type: 'recovery', title: 'Recovery', est: '45 min', blocks: [{ name: 'Recovery day', items: [task('mob', 'Mobility session'), task('bike', 'Bike or jog'), task('foam', 'Stretch and foam roll')] }] });
const tech = () => ({ type: 'skill', title: 'Technical work', est: '60 min', blocks: [] });
const fitness = (title, runs, warm) => ({ type: 'fitness', title, note: 'Take 2–3 minutes between runs to reset. Walk and breathe down at the end.', blocks: [...(warm ? [{ name: 'Warm-up', time: '10–15 min', items: WARM(hasCod([0, runs])) }] : []), { name: 'Runs', items: runs }] });

const WEEKS = 6;
const WED = [
  ['Hard easies', [run('5A', [6], 4, '~22 min')]],
  ['MAS and double hard easies', [run('4B', [8], 2, '~13 min'), run('5B', [6], 3, '~22 min')]],
  ['Tempos, MAS, double hard easies', [run('4A', [8], 1, '~5–6 min'), run('4B', [10], 2, '~15 min'), run('5B', [6], 4, '~30 min')]],
  ['Sprints, tempos, returns, hard easies', [run('1', [4], 1, '~2 min'), run('4A', [12], 1, '~8–9 min'), run('4D', [10], 2, '~15–17 min'), run('5B', [6], 4, '~30 min')]],
  ['Sprints, tempos, returns, hard easies', [run('1', [6], 1, '~3 min'), run('4A', [12], 1, '~8–9 min'), run('4D', [10], 2, '~15–17 min'), run('5B', [4], 4, '~22 min')]],
  ['Sprints, tempos, returns, hard easies', [run('1', [6], 1, '~3–4 min', { all65: 1 }), run('4A', [12], 2, '~18–20 min', { suggested: 1 }), run('4D', [10], 2, '~15–17 min'), run('5B', [4], 4, '~22 min')]]
];
const SUN = [
  ['1km repeats', [run('5C', [5], 1, '~28–30 min')]],
  ['Broken bronco and 1km repeats', [run('4C', [4], 1, '~8 min'), run('5C', [5], 1, '~28–30 min')]],
  ['Blackhole, hard easies, 1km repeats', [run('2A', [4], 1, '~2 min'), run('5A', [4, 5, 6], 1, '~3–4 min', { note: 'Sets are not stated for this session, so run one set.' }), run('5C', [6], 1, '~34–36 min')]],
  ['Blackhole, mixed, bronco, 1km', [run('2A', [4], 1, '~2 min'), run('4E', [3, 4], 1, '~6–8 min'), run('4C', [4], 1, '~8 min'), run('5C', [5], 1, '~28–30 min')]],
  ['Double trouble, mixed, 1km', [run('3B', [4], 1, '~6–8 min'), run('4E', [3, 4], 2, '~14–18 min'), run('5C', [5], 1, '~28–30 min')]],
  ['Double trouble, mixed, 1km', [run('3B', [4], 1, '~6–8 min'), run('4E', [3, 4], 3, '~22–28 min'), run('5C', [5], 1, '~28–30 min')]]
];
const FRI = [null, null, null,
  ['Hard easies', [run('5A', [4, 5, 6], 1, '~3–4 min', { note: 'Sets are not stated for this session, so run one set after the gym.' })]],
  ['1km at comfortable hard', [run('5C', [1, 2], 1, '~4–11 min', { effort: 'Comfortable hard' })]],
  ['1km at comfortable hard', [run('5C', [1, 2], 1, '~4–11 min', { effort: 'Comfortable hard' })]]
];
const hasCod = f => f[1].some(x => x.r === '2A' || x.r === '3B');
// d: 0 = Monday ... 6 = Sunday. Order = running order for the day.
// Technical work runs every day except the full recovery day (0 = Monday ... 6 = Sunday; the app lets it be Thursday or Saturday).
var restDay = 5;
function planDay(w, d) {
  const out = [], put = (id, s) => out.push({ ref: `w${w + 1}d${d}-${id}`, ...s }), putRun = f => put('fit', { ...fitness(...f, 1), est: `~${RUN_EST[d][w]} min` });
  if (d === restDay) { put('rec', recovery()); return out; }
  if (d === 0) put('gym', gymA(w));
  if (d === 1 && w > 0) put('up', upper());
  if (d === 2) putRun(WED[w]);
  if (d === 4) { put('gym', gymB(w)); if (FRI[w]) putRun(FRI[w]); }
  if (d === 6) putRun(SUN[w]);
  // ids for Monday and Friday stay as they were, so sessions already logged keep their results
  put(d === 0 ? 'off' : d === 4 && w < 3 ? 'skill' : 'tech', tech());
  return out;
}
const LIB = { gymA: gymA(0), gymB: gymB(0), circuit: circuit(), upper: upper(), warmup: warmup(true), mobility: mobility(), recovery: recovery(), skills: tech() };
for (const [r, reps, sets, clock] of [['1', [4], 1, '~2 min'], ['2A', [4], 1, '~2 min'], ['3B', [4], 1, '~6–8 min'], ['4A', [8], 1, '~5–6 min'], ['4B', [8], 2, '~13 min'], ['4C', [4], 1, '~8 min'], ['4D', [10], 2, '~15–17 min'], ['4E', [3, 4], 1, '~6–8 min'], ['5A', [6], 4, '~22 min'], ['5B', [6], 3, '~22 min'], ['5C', [5], 1, '~28–30 min']])
  LIB['run' + r] = { ...fitness(RUNS[r].name, [run(r, reps, sets, clock)]), note: `Run ${r}. ${RUNS[r].cat}.` };

const GEAR = { squat: 'Barbell', split: 'Dumbbells', trap: 'Trap bar', latsq: 'Kettlebell', morning: 'Barbell', bulg: 'Dumbbells', boxj: 'Box', row: 'Barbell', kbsq: 'Kettlebell', lunge3: 'Body weight', medpush: 'Medicine ball' };
