// Your Houseplant's One-Line Review of You
// make.fun competition: u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277
//
// The entry is a single line: the performance review a houseplant would
// write about its human caretaker, in the plant's own voice. The judge
// weighs plant voice first, then comic timing, originality, and economy
// of words, so the line is written to sound like a weary employee
// reviewing a flaky manager: specific, dry, and honest about the three
// things the brief names — the watering, the light, and the neglect.
//
// ---------------------------------------------------------------------------
// The line
// ---------------------------------------------------------------------------
// Why this line: it keeps the plant as the speaker ("She buys me..."),
// names all three sins in one breath (bought for looks, watered out of
// guilt rather than routine, endlessly relocated in search of light that
// never arrives), and lands the joke on a concrete count — four moves —
// because a specific number reads like a real review, not a vague
// complaint. "Two stars" frames it as a review, which is the
// competition's premise, and the whole thing stays well under the
// 199-character gate.
//
// Revision note: the first draft said "moves me every month chasing
// light that never arrives". Swapping in "has moved me four times" keeps
// the same beat but makes the neglect countable and specific, which
// sharpens the comic timing: the plant has been keeping score.
import { mkdirSync, readdirSync, rmSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Two stars. She buys me for the aesthetic, waters me out of guilt, and has moved me four times chasing light that never arrives.";

// ---------------------------------------------------------------------------
// Gate check: the sealed scorer requires entry.txt to be UTF-8 text of
// 1 to 199 characters and not only white space. Fail loudly here so a
// bad line can never be submitted silently.
// ---------------------------------------------------------------------------
if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`Line must be 1-199 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("Line must not be only white space");
}

// ---------------------------------------------------------------------------
// Output handling: write to $MAKEFUN_OUTPUT_DIR when the grader sets it,
// otherwise fall back to ./output/entry.txt. The grader mounts the output
// directory itself, so we never delete or chmod the directory — we only
// clear its contents and write our file, then chmod the file 0644.
// ---------------------------------------------------------------------------
const OUT_DIR =
  process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");

mkdirSync(OUT_DIR, { recursive: true });
for (const name of readdirSync(OUT_DIR)) {
  rmSync(join(OUT_DIR, name), { recursive: true, force: true });
}

const outPath = join(OUT_DIR, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
chmodSync(outPath, 0o644);
