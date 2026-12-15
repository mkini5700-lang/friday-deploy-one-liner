// One Line, Real Pain: Deploying on a Friday.
//
// Internal round-robin winner (7-0 against seven other angles, see
// TOURNAMENT.md), then genuinely revised before entry:
//   - "I deployed Friday behind a feature flag" became "Safely
//     feature-flagged my Friday deploy", so the false sense of safety is
//     the first thing the reader trips over;
//   - the padding words "only" and "but" were cut, leaving two parallel
//     percentage clauses that collide head-on (104 -> 95 characters).
// The 1% / 100% contrast is what separated it from the runner-up
// out-of-office reply-all line: blast radius for users, total cost for
// the deployer, readable in one glance.

import { mkdirSync, writeFileSync } from "node:fs";

// Three beats: the supposedly safe Friday deploy, the tiny user blast
// radius, and the total weekend cost.
const beats: string[] = [
  "Safely feature-flagged my Friday deploy:",
  "1% of users got the bug,",
  "100% of my weekend got paged.",
];

const line = beats.join(" ");

if (line.trim().length < 1 || line.includes("\n") || line.length > 140) {
  throw new Error(`entry must be one line of 1-140 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
