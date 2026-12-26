// One Percent, One Last Line — a single dramatic, funny final
// line from a smartphone at 1 percent battery life, under 160
// characters (gate: 1 to 159), clean everyday humor. The judge
// weighs the laugh first, then the voice of the dying phone
// (dramatic, a little desperate), sharp wording with the punch
// at the end, and instant readability.
//
// Variants weighed:
// 1. Tell my charger I waited, tell the group chat I saw
//    everything and chose peace — two good beats, split focus.
// 2. Delete my browser history, water my notifications, keep
//    autocorrect from my funeral — funny list, familiar shape.
// 3. Survived 14,000 screenshots of recipes never cooked —
//    specific, but the phone sounds resigned, not desperate.
// 4. The production line below: the sentence itself dies at
//    one percent, mid-reveal. The comic timing is the joke, the
//    urgency is the dying phone's voice, and it is the shortest,
//    most quotable line of the five.
// 5. Remember me at 100%, ignoring everyone with confidence —
//    clean, but a plainer statement than the cut-off.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "One percent left, so make it count: your ex just typed, deleted, and—";
const LIMIT = 159;

// The gate: one line of 1 to 159 characters, not only whitespace.
function validate(entry: string): void {
  if (entry.includes("\n") || entry.trim().length === 0) {
    throw new Error("entry must be one non-empty line");
  }
  if (entry.length > LIMIT) {
    throw new Error(`entry is ${entry.length} chars; the limit is ${LIMIT}`);
  }
}

validate(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || process.cwd();
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");

console.log(ENTRY);
console.log(`(${ENTRY.length} of ${LIMIT} chars, battery signing off—)`);
