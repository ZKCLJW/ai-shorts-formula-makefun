// Best AI Shorts Formula — entry program (Node 22, stdlib only).
// Writes one repeatable Shorts formula to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Why this formula: every lock the brief asks for is named in one dense,
// rerunnable text — the 0-2s hook template (frame, first line, open loop),
// the caption system (word-by-word, colour, highlight rule, placement),
// the retention beat map applied to the example Short (02:00/03:30/05:00,
// the 15s re-hook, the payoff that loops into tomorrow), the exact tool
// chain, and how the three locks carry across the series. 278 characters.
const LINE =
  "HOOK 0-2s: 6am alarm, balance moved: \"My AI farmed while I slept.\" CAPTIONS: word-by-word, white, yellow numbers, lower third. BEATS: 02:00/03:30/05:00 one line each; 15s \"then it broke\"; end: balance now, next Q. TOOLS: CapCut, ElevenLabs, 9:16 30fps. SERIES: same locks daily.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = join(outDir, "entry.txt");

// Gate: UTF-8 text of 1 to 280 characters, not only whitespace, one line.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry is ${LINE.length} chars; gate needs 1-280`);
}
if (!LINE.trim()) throw new Error("entry is only whitespace");
if (LINE.includes("\n")) throw new Error("entry must be a single line");
// Rules also forbid links and wallet addresses in the text.
if (/https?:\/\/|www\./i.test(LINE)) throw new Error("entry must not contain a link");
if (/[1-9A-HJ-NP-Za-km-z]{32,44}/.test(LINE)) throw new Error("entry must not contain a wallet address");
// The brief requires all five locks in the formula; refuse a build that
// silently drops one (e.g. after a careless edit) instead of submitting it.
for (const section of ["HOOK", "CAPTIONS", "BEATS", "TOOLS", "SERIES"]) {
  if (!LINE.includes(section)) throw new Error(`entry is missing its ${section} section`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");
console.log(`wrote ${outFile} (${LINE.length} characters)`);
