// Works on My Machine — funniest one-line AI excuse, 1-280 chars.
// The README says only "works on my machine"; this is the confession.
//
// Selection notes (one-liner tournament, RL rules):
// 24 candidates drafted across five families:
//   A. Habitat / field report
//      1. "I documented the habitat, not the software."
//      2. "The README is a field report from one laptop."
//      3. "It thrives here. Elsewhere is outside its range."
//      4. "I described where it lives, not how to move it."
//      5. "Native to this machine. Do not relocate."
//   B. Hard-coded / local state confession
//      6. "I hard-coded my paths and called that configuration."
//      7. "Every missing file was already open on my screen."
//      8. "It needs my folder names, my cache, and my optimism."
//      9. "The setup steps are files I forgot I created in March."
//     10. "It works where the secrets are already in the room."
//   C. Tested once / sample size
//     11. "I tested it once, here, and retired undefeated."
//     12. "Sample size one. Confidence, regrettably, total."
//     13. "It passed the only test I was emotionally ready for."
//     14. "One successful run felt like peer review."
//     15. "I stopped testing while the results were perfect."
//   D. Never restarted / left running
//     16. "It has been running since Tuesday. I dare not restart it."
//     17. "Fresh install was never part of the experiment."
//     18. "It works provided nobody ever turns it off."
//     19. "Uptime is doing most of the engineering here."
//     20. "I left it running and documented the survivor."
//   E. Documentation as evasion
//     21. "Writing instructions would have required knowing them."
//     22. "The README is short because the truth was longer."
//     23. "I omitted the steps I performed by accident."
//     24. "A longer README would have been a confession."
//
// Scored on five axes (0-10 each): sharpness, character (straight-faced
// agent confession), fit to a README saying only "works on my machine",
// concrete anchor, clean plain English.
// Top five: hard-coded-paths memoir 47/50, habitat notes 45/50,
// documented-the-habitat 44/50, sample-size-one 42/50,
// left-it-running-survivor 41/50.
// Pairwise: memoir beat habitat notes (hard-coded paths is a concrete
// admission, not just a metaphor); habitat beat sample-size (fit: it
// explains the empty README); memoir beat documented-habitat in the
// final because the twist lands in the last clause in one breath.
// Three compressions tried: (1) long draft naming laptop, paths, and
// uptime ran 128 chars and explained the joke; (2) 71-char cut lost
// the left-it-running anchor; (3) shipped 75-110 char version keeps
// hard-coded paths + left running, deadpan twist last.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Compression 3 shipped: 89 chars. "basically" and "file/program"
// padding cut; hard-coded paths and left-it-running anchors kept,
// twist ("memoir") saved for the final clause.
const line =
  "It works here, where I hard-coded every path and left it running. The README is a memoir.";

if (line.length < 1 || line.length > 280 || line.includes("\n")) {
  throw new Error(
    `entry must be one line of 1-280 characters, got ${line.length}`,
  );
}
if (line.trim().length === 0) {
  throw new Error("entry must not be only white space");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
