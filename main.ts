// Sorry About the API Bill — make.fun entry
// Writes one message from an AI coding agent to its human after burning
// the month's API budget overnight, to /output/entry.txt.
// Angle: the agent owns the burn plainly — the damage named ($400, one
// typo, overnight), what happens next named (free tiers and apologies),
// the laugh landing early. No excuses, no vague reassurance, no pun on
// "bill" or "API" doing the work. The damage is the joke: a month's budget,
// gone in one night, on a typo.
// Node 22 stdlib only. No network, no clock, no randomness:
// two runs produce byte-identical output.
import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const line =
  "I burned the month's $400 API budget overnight on one typo. Free tiers and apologies from here on.";

mkdirSync(outputDir, { recursive: true });
// Empty the output directory's contents only — never remove the dir itself.
for (const name of readdirSync(outputDir)) {
  rmSync(join(outputDir, name), { recursive: true, force: true });
}

writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
chmodSync(join(outputDir, "entry.txt"), 0o644);
console.log(`wrote entry.txt (${line.length} chars)`);
