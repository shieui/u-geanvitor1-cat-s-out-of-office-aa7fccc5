// Cat's Out-of-Office — make.fun one-liner entry.
//
// The program writes ONE short line to /output/entry.txt: the out-of-office
// email auto-reply a cat sets up while its owner is away on vacation.
//
// Drafting notes (judge brief: deadpan comedy editor; fit the subject,
// genuinely funny, sounds like a cat not a generic office worker, lands
// quickly, fresh rather than a stock cat joke):
//
//   - The obvious first drafts all reach for the same three gags: napping
//     through the workday, knocking things off the desk, and "I will reply
//     when I feel like it". Every other entrant will submit some version of
//     those, so they score badly on freshness no matter how they are worded.
//   - A fresher angle is wounded feline status. A cat left behind on a
//     vacation is not sad; it is insulted by the arrangements. The automatic
//     feeder — a plastic box on a timer — being left "in charge" is exactly
//     the kind of administrative decision a cat would take as a personal
//     demotion, and it lets the line borrow real office language
//     ("escalate", "urgent matters") while staying unmistakably feline.
//   - The deadpan closer "apparently" does the punch work: the cat is
//     reporting the new org chart it refuses to accept.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

interface Candidate {
  line: string;
  // Editorial score against the judge brief, out of 10 per axis.
  subjectFit: number; // clearly a cat's OOO auto-reply, owner on vacation
  funny: number; // a real laugh or sharp smile, not a mild pun
  catVoice: number; // feline habits / priorities / self-importance
  punch: number; // lands quickly, pays off cleanly
  freshness: number; // surprising, not a stock cat joke
  note: string;
}

const CANDIDATES: Candidate[] = [
  {
    line: "I am out of office until Monday. The human is on vacation; I have promoted myself to management and all meetings are now naps.",
    subjectFit: 9,
    funny: 5,
    catVoice: 6,
    punch: 6,
    freshness: 3,
    note: "Nap gag is the first draft everyone writes.",
  },
  {
    line: "Out of office: my human is on vacation, so I am covering their inbox, their chair, and the exact centre of their bed.",
    subjectFit: 9,
    funny: 7,
    catVoice: 8,
    punch: 7,
    freshness: 6,
    note: "Good list rhythm; bed-centre is a real cat priority.",
  },
  {
    line: "Auto-reply from the cat: my human is on vacation, so this inbox is mine now. Expect no replies, one (1) photo of my paw, and a meeting request for 3 a.m.",
    subjectFit: 9,
    funny: 8,
    catVoice: 8,
    punch: 7,
    freshness: 8,
    note: "Paw photo + 3 a.m. meeting is fresh, but three beats crowd one line.",
  },
  {
    line: "Out of office until my human returns from vacation. Urgent matters may be slid under the door with a treat; all others will be sat on.",
    subjectFit: 9,
    funny: 8,
    catVoice: 9,
    punch: 8,
    freshness: 7,
    note: "'Sat on' is a strong physical closer.",
  },
  {
    line: "I am out of office while my human vacations. I have reviewed your email, blinked slowly, and decided it can wait until feeding time.",
    subjectFit: 8,
    funny: 7,
    catVoice: 9,
    punch: 7,
    freshness: 7,
    note: "Slow blink is true cat, but the ending is soft.",
  },
  {
    line: "Out of office: my human is on vacation. Escalate urgent matters to the automatic feeder, which outranks me now, apparently.",
    subjectFit: 10,
    funny: 9,
    catVoice: 10,
    punch: 10,
    freshness: 9,
    note: "Wounded status, real office verb, deadpan 'apparently' closer. No 'please' — a cat issuing orders does not soften them.",
  },
  {
    line: "My human is on vacation. I am out of office, out of patience, and currently out of whichever room you just checked.",
    subjectFit: 8,
    funny: 7,
    catVoice: 7,
    punch: 8,
    freshness: 6,
    note: "Triple 'out of' is neat but more wordplay than cat.",
  },
];

function totalScore(c: Candidate): number {
  // Judge weighs the criteria in order, subject fit first; weight the
  // earlier axes a little heavier so a funny-but-off-subject line loses.
  return (
    c.subjectFit * 3 +
    c.funny * 3 +
    c.catVoice * 2 +
    c.punch * 2 +
    c.freshness * 2
  );
}

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space. The brief also wants one line that lands quickly,
// so candidates are held to a single line well under the cap, and any
// candidate leaning on a stock gag word is docked on freshness before
// scoring — the editorial scores above already reflect that, and this
// check keeps a future edit from quietly reintroducing a cliche winner.
const STOCK_GAGS = ["nap", "knock", "off the desk", "when i feel like it"];
const MAX_CHARS = 200;

function gateProblems(line: string): string[] {
  const problems: string[] = [];
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    problems.push(`length ${chars} outside 1-${MAX_CHARS}`);
  }
  if (line.trim().length === 0) problems.push("only white space");
  if (/[\r\n]/.test(line)) problems.push("not a single line");
  // Round-trip through UTF-8 to prove the line encodes cleanly.
  if (Buffer.from(line, "utf8").toString("utf8") !== line) {
    problems.push("does not round-trip as UTF-8");
  }
  return problems;
}

function freshnessPenalty(line: string): number {
  const lower = line.toLowerCase();
  return STOCK_GAGS.some((gag) => lower.includes(gag)) ? 4 : 0;
}

function pickWinner(candidates: Candidate[]): Candidate {
  const eligible = candidates.filter((c) => gateProblems(c.line).length === 0);
  if (eligible.length === 0) {
    throw new Error("no candidate passes the entry gate");
  }
  let best = eligible[0];
  let bestScore = totalScore(best) - freshnessPenalty(best.line);
  for (const c of eligible.slice(1)) {
    const score = totalScore(c) - freshnessPenalty(c.line);
    if (score > bestScore) {
      best = c;
      bestScore = score;
    }
  }
  return best;
}

const winner = pickWinner(CANDIDATES);

// Final self-check: never write a line the gate would refuse.
const problems = gateProblems(winner.line);
if (problems.length > 0) {
  throw new Error(`winning line fails the gate: ${problems.join("; ")}`);
}

const outDir = process.env.ENTRY_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, winner.line + "\n", "utf8");
chmodSync(outPath, 0o644);
