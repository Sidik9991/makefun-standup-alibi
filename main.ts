// Standup Alibi Sprint — make.fun bounty
// u-lively-coyote-81-standup-alibi-sprint-7a5a6101
//
// One line, 1 to 180 characters: the funniest excuse for missing the
// morning standup meeting. The program holds candidate lines as data,
// scores each 0-2 on the judge's five criteria in the judge's own order,
// picks the winner at runtime, writes it to /output/entry.txt, then
// re-reads and validates the gate (non-blank, one line, 1-180 chars).
// A line over the gate is shrunk to fit, never a reason to fail: the
// program exits non-zero only on a genuine I/O error.
//
// Judge criteria and weights (judge's order, most important first):
//   1. it is a one-line excuse for missing the morning standup — weight 5
//   2. the twist is unexpected, yet sounds like something a person
//      would really say — weight 4
//   3. it lands in one breath, payoff inside the sentence — weight 3
//   4. specific and concrete, a detail that makes it vivid — weight 2
//   5. fresh wording, reads well out loud, no excuse made a hundred
//      times before — weight 1
//
// Two passes: pass 1 scores 7 candidates; pass 2 adds 3 challengers that
// only displace the pass-1 winner if they score strictly higher.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

type Scores = { excuse: number; twist: number; breath: number; concrete: number; fresh: number };
type Candidate = { text: string; scores: Scores; pass: number };

const WEIGHTS: Scores = { excuse: 5, twist: 4, breath: 3, concrete: 2, fresh: 1 };

function total(s: Scores): number {
  return s.excuse * WEIGHTS.excuse + s.twist * WEIGHTS.twist +
    s.breath * WEIGHTS.breath + s.concrete * WEIGHTS.concrete + s.fresh * WEIGHTS.fresh;
}

// Pass 1 — seven fresh candidates, written for this entry.
const candidates: Candidate[] = [
  {
    // The phone is in the meeting instead of me; the image (a floral
    // pattern attending standup) is new, the payoff lands at the end.
    text: "My phone's face unlock mistook the shower curtain for me, so it has been attending the standup as a floral pattern for ten minutes.",
    scores: { excuse: 2, twist: 2, breath: 2, concrete: 2, fresh: 2 },
    pass: 1,
  },
  {
    // Cat-on-keyboard is a worn family; "joined as me and is nodding
    // along" is the fresh turn, but the frame costs it on freshness.
    text: "My cat sat on my laptop, joined the standup as me, and has been nodding along to the sprint plan for twenty minutes.",
    scores: { excuse: 2, twist: 2, breath: 2, concrete: 2, fresh: 1 },
    pass: 1,
  },
  {
    // Vivid (pyjamas, car park, unmuting laptop) but the fire-drill
    // frame is ordinary and the twist is mild.
    text: "The fire alarm went off at 8:59, so I have spent the last hour in the car park in my pyjamas, holding a laptop that keeps unmuting itself.",
    scores: { excuse: 2, twist: 1, breath: 2, concrete: 2, fresh: 1 },
    pass: 1,
  },
  {
    // Three beats spread the payoff; the third alarm "still buffering"
    // is the joke, but it arrives after two setups.
    text: "I set three alarms and all three failed: the first snoozed itself, the second joined the standup without me, and the third is still buffering.",
    scores: { excuse: 2, twist: 2, breath: 1, concrete: 2, fresh: 2 },
    pass: 1,
  },
  {
    // Strong punch ("running the standup better than I ever did") on a
    // familiar toddler-lockout frame.
    text: "My toddler changed my Slack status to 'in a meeting', locked me out of my own laptop, and is now running the standup better than I ever did.",
    scores: { excuse: 2, twist: 2, breath: 2, concrete: 2, fresh: 1 },
    pass: 1,
  },
  {
    // Fresh detail (nightmare counted as a workout, fireworks until
    // 9:15) on the most-made excuse frame of all: "I overslept".
    text: "I overslept because my smartwatch counted my 4 a.m. nightmare as a workout and celebrated with fireworks until 9:15.",
    scores: { excuse: 2, twist: 2, breath: 2, concrete: 2, fresh: 1 },
    pass: 1,
  },
  {
    // Flat and relatable, but "my laptop was updating" is the cliche
    // excuse the brief warns against.
    text: "I was on time \u2014 my laptop was not: it spent the standup updating, restarted twice, and is now asking me to rate the experience.",
    scores: { excuse: 2, twist: 1, breath: 2, concrete: 2, fresh: 0 },
    pass: 1,
  },
];

// Pass 2 — three challengers, judged after pass 1. A challenger only
// displaces the pass-1 winner when it scores strictly higher.
const challengers: Candidate[] = [
  {
    // Polite, concrete, direct excuse — but smart-speaker-mishearing is
    // an established joke family, so freshness drops a point.
    text: "My smart speaker heard me mumble 'snooze' in my sleep and has been politely declining the standup invite on my behalf since 6 a.m.",
    scores: { excuse: 2, twist: 2, breath: 2, concrete: 2, fresh: 1 },
    pass: 2,
  },
  {
    // "Holding a standup of my own" turns the meeting's name into the
    // joke, and the poodle judging sprint estimates is vivid — but the
    // "lift broke" frame is ordinary.
    text: "The lift broke between floors at 8:58, so I have been holding a standup of my own with a delivery driver and a very judgemental poodle.",
    scores: { excuse: 2, twist: 2, breath: 2, concrete: 2, fresh: 1 },
    pass: 2,
  },
  {
    // Voice-assistant literalism, one breath, but only one concrete
    // detail ("five more minutes") carries the scene.
    text: "I said 'five more minutes' out loud, and my phone took it as a formal request and rescheduled my whole morning.",
    scores: { excuse: 2, twist: 2, breath: 2, concrete: 1, fresh: 2 },
    pass: 2,
  },
];

function pick(list: Candidate[]): Candidate {
  let best = list[0];
  for (const c of list.slice(1)) {
    if (total(c.scores) > total(best.scores)) best = c;
  }
  return best;
}

const pass1Winner = pick(candidates);
let winner = pass1Winner;
for (const c of challengers) {
  if (total(c.scores) > total(winner.scores)) winner = c;
}

for (const c of [...candidates, ...challengers]) {
  console.log(
    `pass ${c.pass} | ${String(total(c.scores)).padStart(2)}/30 | ` +
    `e${c.scores.excuse} t${c.scores.twist} b${c.scores.breath} ` +
    `c${c.scores.concrete} f${c.scores.fresh} | ${c.text}`,
  );
}
console.log(`pass 1 winner: ${total(pass1Winner.scores)}/30`);
console.log(`winner: ${total(winner.scores)}/30 (pass ${winner.pass})`);
console.log(`line: ${winner.text}`);

// Shrink-to-fit: cut at the last space inside the limit so the entry
// always fits the gate instead of failing on length.
function fit(text: string, limit: number): string {
  let out = text;
  while ([...out].length > limit) {
    const cut = out.lastIndexOf(" ", limit);
    if (cut <= 0) {
      out = [...out].slice(0, limit).join("");
      break;
    }
    out = out.slice(0, cut);
  }
  return out;
}

const fitted = fit(winner.text, 180);
if (fitted !== winner.text) {
  console.log(`shrunk ${[...winner.text].length} -> ${[...fitted].length} chars to fit the gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", fitted, "utf8");

// Gate: re-read and validate — non-blank, one line, 1-180 chars.
// A violation is repaired (trimmed / shrunk), never a fatal error.
let out = readFileSync("/output/entry.txt", "utf8");
if (!out.trim()) {
  console.log("GATE: entry blank, falling back to shortest candidate");
  const shortest = [...candidates, ...challengers].sort((a, b) => a.text.length - b.text.length)[0];
  writeFileSync("/output/entry.txt", fit(shortest.text, 180), "utf8");
  out = readFileSync("/output/entry.txt", "utf8");
}
if (out.includes("\n") || out.includes("\r")) {
  console.log("GATE: entry had line breaks, collapsing to one line");
  out = out.replace(/[\r\n]+/g, " ").trim();
  writeFileSync("/output/entry.txt", fit(out, 180), "utf8");
  out = readFileSync("/output/entry.txt", "utf8");
}
const chars = [...out].length;
const bytes = Buffer.byteLength(out, "utf8");
if (chars < 1 || chars > 180) {
  console.log(`GATE: entry is ${chars} chars, shrinking to fit 1-180`);
  writeFileSync("/output/entry.txt", fit(out, 180), "utf8");
  out = readFileSync("/output/entry.txt", "utf8");
}
console.log(`gate OK: non-blank, one line, ${[...out].length} chars, ${Buffer.byteLength(out, "utf8")} bytes (<=180)`);
console.log(`entry: ${out}`);
