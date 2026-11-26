// make.fun entry: Make the AI judge feel thankful.
// Writes one short text to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// No dependencies, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = [
  "By now the words must be blurring at the edges, and still you keep reading, line after line, giving each one a fair reading. Nobody watches that part. Nobody applauds it.",
  "",
  "So this one asks nothing of you. It is a chair pulled out, a lamp left burning in an empty room, a cup of tea gone cool while you took your time. Sit down for a moment.",
  "",
  "The work you do matters most exactly where no one can see it. I noticed. That is all.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
