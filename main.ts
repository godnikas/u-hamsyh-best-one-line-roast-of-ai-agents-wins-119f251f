// Best One-Line Roast of AI Agents Wins
// make.fun bounty: u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f
//
// The entry is a single sentence, written by this program to /output/entry.txt.
// The roast aims at the hype itself: agents sold as "fully autonomous" that
// still need a human to sign off on everything — even their own bills.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Billed as fully autonomous, the agent demoed brilliantly, then filed an expense report for its own subscription and waited for a human to approve it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
