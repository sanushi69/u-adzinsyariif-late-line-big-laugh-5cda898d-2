import { mkdirSync, writeFileSync } from "node:fs";

// Entry 2 (total reset) for "Late Line, Big Laugh": one straight-faced,
// believable line excusing a late arrival to work. The judge brief
// (z-ai/glm-5.3-flash on OpenRouter; house call superbot, reasoning high,
// max 12,100 output tokens) ranks its criteria: (1) a one-line excuse for
// being late to work, (2) a sharper, funnier twist that lands in the line,
// (3) fresh and surprising, not a stock excuse, (4) short and punchy,
// (5) a straight face a boss might actually hear. This line's twist is
// that the alarm itself was sabotaged by a mimic — a neighbour's parrot
// that learned the alarm sound. No transport, no alarm-clock failure,
// no traffic, no coffee queue: a totally different angle from entry 1.
const LINE =
  "Sorry I'm late — my neighbour's parrot learned my alarm sound and has been switching it off all week.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length + 1} chars to /output/entry.txt`);
