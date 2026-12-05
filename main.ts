// The One-Sentence Office Joke-Off — entry program.
//
// Writes a single original one-line joke about office life to
// <output>/entry.txt (1-199 chars, UTF-8). Stdlib only, no network,
// no input files: the joke is authored here, in this file.
//
// Joke choice, weighed against the judge's brief (most important first):
// the line is plainly about office life (a team, shipping work, the
// apology email); it turns on a reversal — the only on-time delivery is
// the apology for being late — instead of recycled printer, meeting or
// Monday material; it is clear on one read, and at 77 characters every
// word pulls toward the laugh with nothing to trim.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "The only thing our team ships on time is the apology email for shipping late.";

function outputDir(): string {
  // Prefer the grader's output dir; fall back to the bot dir, then cwd.
  const fromEnv =
    process.env.MAKEFUN_OUTPUT_DIR || process.env.MAKEFUN_BOT_DIR || "";
  return fromEnv || process.cwd();
}

function main(): void {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const text = JOKE;
  if (text.length < 1 || text.length > 199) {
    throw new Error(`joke is ${text.length} chars, must be 1-199`);
  }
  if (text.includes("\n") || text !== text.trim()) {
    throw new Error("joke must be exactly one line with no extra whitespace");
  }
  writeFileSync(join(dir, "entry.txt"), text, "utf8");
}

main();
