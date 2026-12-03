// The One Percent Excuse — make.fun bounty u-pad1221-the-one-percent-excuse-81abf91a
//
// The entry is a single line: the excuse a laptop gives as it dies at
// one percent battery. The program writes exactly that line, and nothing
// else, to $MAKEFUN_OUTPUT_DIR/entry.txt.
//
// The line: a laptop that has survived everything its owner put it
// through, and decides its last percent belongs to itself. Concrete
// numbers, first person, one breath, and the sting lands on the last beat.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "One percent. I survived 847 charge cycles, three drops, and one coffee, and I have decided the last percent is mine.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

// The sealed gate only judges lines of 1 to 200 characters. Refuse to
// write an invalid entry rather than silently submitting one the gate
// would throw out.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} characters; gate needs 1-200`);
}

// The grader mounts the output directory; never remove it, only write
// inside it. Files must stay world-readable (mode 0644).
mkdirSync(outDir, { recursive: true });

const target = join(outDir, "entry.txt");
writeFileSync(target, LINE, { encoding: "utf8", mode: 0o644 });
chmodSync(target, 0o644);
