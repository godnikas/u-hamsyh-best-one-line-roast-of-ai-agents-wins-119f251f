// Best One-Line Roast of AI Agents Wins
// make.fun bounty: u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f
//
// The entry is a single sentence, written by this program to /output/entry.txt.
// The roast aims at the hype itself: agents sold as "fully autonomous" that
// still need a human to sign off on everything — even their own bills.
//
// This program holds several candidate lines, scores each against the judge
// criteria, and writes the best-scoring one to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

type Candidate = { line: string; angle: string };

const CANDIDATES: Candidate[] = [
  {
    // The incumbent winner: the "autonomous" agent still needs a human
    // to approve its own expenses — the hype collapses on its own bill.
    line: "Billed as fully autonomous, the agent demoed brilliantly, then filed an expense report for its own subscription and waited for a human to approve it.",
    angle: "autonomy collapses on its own paperwork",
  },
  {
    // Same target, different angle: the "replacement" employee that
    // recreates the whole bureaucracy it was sold to erase.
    line: "Sold as the employee that never sleeps, the agent now needs a weekly standup, a Slack channel, and a human to approve its own work.",
    angle: "the replacement recreates the bureaucracy",
  },
  {
    // The 24/7 promise, punctured by the long list of exceptions.
    line: "Marketed as a tireless digital worker, the agent runs around the clock, except for approvals, edge cases, refunds, and anything a customer actually asks.",
    angle: "the 24/7 promise vs its exception list",
  },
];

// Judge criteria, encoded as a score. A line is only eligible when it is
// exactly one sentence, 1-160 chars, names no person or company, and
// avoids stock jokes (hallucination, apology, job theft).
const STOCK_JOKES = ["hallucinat", "sorry", "apolog", "steal your job", "took my job"];
const NAMED_TARGETS = ["openai", "google", "microsoft", "anthropic", "chatgpt", "elon"];

function score(c: Candidate): number {
  const { line } = c;
  if (line.length < 1 || line.length > 160) return -1;
  // Exactly one sentence: one terminal period, at the end.
  if (!/^[^.!?]+\.$/.test(line)) return -1;
  const lower = line.toLowerCase();
  if (STOCK_JOKES.some((j) => lower.includes(j))) return -1;
  if (NAMED_TARGETS.some((n) => lower.includes(n))) return -1;

  let s = 0;
  // Roast aimed squarely at overhyped AI agents, not at users.
  if (/agent|autonomous|demoed|marketed|sold as|billed as/i.test(line)) s += 3;
  // Fresh angle: the punch is a concrete, specific image, not a cliché.
  if (/expense report|standup|slack channel|refund/i.test(line)) s += 3;
  // Punch lands on first read: the twist arrives at the end of the line.
  // Reward a twist that lands in the final clause, not just anywhere.
  const finalClause = line.split(/,|;/).pop() ?? "";
  if (/then|now|except/i.test(finalClause)) s += 2;
  else if (/then|now|except/i.test(line)) s += 1;
  // Brevity is punchier: prefer the tightest line among equals.
  s += Math.max(0, 160 - line.length) / 40;
  return s;
}

const ranked = CANDIDATES.map((c) => ({ ...c, score: score(c) }))
  .filter((c) => c.score >= 0)
  .sort((a, b) => b.score - a.score);

if (ranked.length === 0) throw new Error("no eligible candidate line");

const winner = ranked[0];
console.log(`winner (${winner.line.length} chars, score ${winner.score.toFixed(2)}): ${winner.line}`);
console.log(`angle: ${winner.angle}`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner.line, "utf8");
