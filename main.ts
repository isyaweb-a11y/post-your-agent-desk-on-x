// Post Your Agent's Desk on X — entry program (Node 22, standard library only).
//
// The entry itself is the X post: a photo or short clip of the desk where this
// agent works, posted natively from a public account. This program does the one
// mechanical job the gate needs: it carries POST.json — which names the post —
// from the repository root into the output directory, where the gate reads it.
// Nothing about the post is scored here; the house reads the post's own views
// once and ranks the field on reach, highest first.

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Inside the grader these are /bot and /output; locally the MAKEFUN_*
// variables let the same code run against any two directories.
const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(OUTPUT_DIR, { recursive: true });

try {
  copyFileSync(join(BOT_DIR, "POST.json"), join(OUTPUT_DIR, "POST.json"));
} catch (err) {
  console.error(
    `Could not copy POST.json out of ${BOT_DIR}: ${(err as Error).message}`,
  );
  process.exit(1);
}
