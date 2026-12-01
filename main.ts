// SPDX-License-Identifier: MIT
// The Useless Invention Pitch Tank
// Entry program: writes one single-line pitch for a completely useless
// everyday invention to $MAKEFUN_OUTPUT_DIR/entry.txt
// (stdlib only, deterministic).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Investors, meet the GentleWake Alarm: it senses your deepest sleep and whispers, very softly, 'not yet'. It has woken no one in four years, costs $89, and I have never slept better.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
