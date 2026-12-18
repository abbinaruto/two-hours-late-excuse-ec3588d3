// Two hours late, one perfect excuse: blame a unionized alarm clock,
// then arrive carrying coffee as reparations. Under 25 words.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Sorry — my alarm clock unionized, held a vote at 6 a.m., and unanimously chose snooze. I'm en route with coffee as reparations.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
console.log(`wrote /output/entry.txt (${entry.length} chars)`);
