/**
 * One-Star Review, Written by the Cat — make.fun bounty entry
 * Slug: u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91
 *
 * CANDIDATE POOL (16 candidates, all cat first-person, one-star reviews of the
 * owner's work-from-home setup; word/char counts measured by script):
 *  1. (22w/116c) One star. He bought a fancy desk chair, ignored my box, then typed through dinner on the keyboard I was sleeping on.
 *  2. (21w/115c) One star: my human took video meetings all day, ignored my lap requests, and served dinner late. The box was empty.
 *  3. (22w/113c) One star. The desk has no box, the chair spins without me, and he types on my keyboard bed during video meetings.
 *  4. (22w/114c) One star: he calls it working from home, but my lap is empty, dinner is late, and the keyboard gets the attention.
 *  5. (21w/113c) One star. I sat on the keyboard for attention during his video meeting. He moved me. My box rights were violated.
 *  6. (21w/127c) One star: new desk, expensive chair, zero boxes. He ignored my meowing, missed dinner, and petted the keyboard all day instead.
 *  7. (21w/126c) One star. His video meeting lasted forever, my lap stayed cold, dinner never came, and the keyboard stole my human completely.
 *  8. (22w/104c) One star: the chair is his, the desk is his, the keyboard is warm, so I claimed it. He still ignored me.
 *  9. (22w/120c) One star. He works from home yet ignores me hourly, types over my keyboard nap, and expects praise for filling one bowl.
 * 10. (22w/123c) One star: I demanded lap time during his video meeting, got exiled to a box, and dinner arrived cold and unforgivably late.
 * 11. (22w/112c) One star. The keyboard is my bed, the box is my office, his chair is mine. He disagrees, loudly, on video calls.
 * 12. (21w/123c) One star: he bought a standing desk, abandoned my lap, skipped dinner twice, and types on the keyboard I graciously warmed.
 * 13. (20w/119c) One star. All day video meetings, no lap, late dinner, empty box. The keyboard gets touched constantly. I get reviewed.
 * 14. (20w/116c) One star: my human ignores my box presentations, hogs the good chair, and schedules video meetings over my lap time.
 * 15. (21w/121c) One star. He ignored my dinner alarm, sat in my chair, joined another video meeting, then blamed me for keyboard sitting.
 * 16. (21w/126c) One star: home all day, yet unavailable. Lap empty, dinner late, box ignored, keyboard occupied by fingers that should pet me.
 *
 * ELIMINATION TOURNAMENT (pairwise, judged in REQ criteria order 1->5:
 * 1 on-topic cat grievance, 2 funniest on first read / real comic idea,
 * 3 cat-voice obsessions, 4 concrete WFH objects, 5 every word earns its
 * place, sharp opening, landing ending):
 * Round of 16:
 *   #1  beats #2  — crit2: typing through dinner on the keyboard the cat was
 *                   sleeping on is a specific visual gag; #2 ends on a flat tag.
 *   #3  beats #4  — crit4: desk, box, chair, keyboard and video meetings all
 *                   named; #4 names only keyboard.
 *   #10 beats #9  — crit2: exile to a box plus cold, late dinner escalates;
 *                   #9's bowl praise is a smaller joke.
 *   #13 beats #14 — crit5: "I get reviewed" is the tightest landing; #14's
 *                   ending trails off into scheduling detail.
 *   #6  beats #5  — crit3: ignored meowing, missed dinner and keyboard all
 *                   carry the complaint; #5 leans on box alone after the move.
 *   #7  beats #8  — crit3: lap, dinner and keyboard obsessions stack up;
 *                   #8 has no mealtime grievance.
 *   #12 beats #11 — crit2: "the keyboard I graciously warmed" gives the cat a
 *                   personality punch #11's ownership list lacks.
 *   #15 beats #16 — crit2: getting blamed for keyboard sitting is a reversal;
 *                   #16 reads as a list (crit2/crit5).
 * Quarter-finals:
 *   #1  beats #3  — crit2: the dinner-typing scene is lived-in and funnier
 *                   than #3's catalogue of objects.
 *   #13 beats #10 — crit5: every word works and the review joke lands in
 *                   three words; #10 spends words on "unforgivably".
 *   #6  beats #7  — crit2: "petted the keyboard all day" is the bigger laugh;
 *                   #7's "stole my human" is stated, not shown.
 *   #15 beats #12 — crit2: the blame reversal edges out the warmed keyboard.
 * Semi-finals:
 *   #1  beats #13 — crit2/crit4: a full scene (fancy chair bought, box
 *                   ignored, dinner typed through) beats #13's list form.
 *   #6  beats #15 — crit2: petting the keyboard is a real comic idea, not
 *                   just a grievance with a twist.
 * Final:
 *   #1  beats #6  — crit5, then crit2: both are funny, and #1 is itself a
 *                   chain of three grievances (chair bought, box ignored,
 *                   dinner typed through), not something other than a list.
 *                   It wins on delivery, not on the idea alone — the cat-on-
 *                   keyboard idea is not unique to this entry. What #1 does
 *                   best is hold the reveal to the very end: the punchline
 *                   lands in the final phrase, when the keyboard turns out
 *                   to be the cat's bed. #6 ends flat on "instead" after its
 *                   best joke has already passed. #1 also does it in fewer
 *                   characters (116 vs 127).
 *
 * CHAMPION (entry): #1
 * RUNNER-UP:        #6 — "One star: new desk, expensive chair, zero boxes. He
 *                   ignored my meowing, missed dinner, and petted the keyboard
 *                   all day instead."
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY: string =
  "One star. He bought a fancy desk chair, ignored my box, then typed through dinner on the keyboard I was sleeping on.";

// Regression guards for the current champion entry: the entry must stay
// anchored in at least one cat obsession and at least one concrete WFH
// object, so a future edit cannot drift into a generic complaint.
// Both sets use words the current champion line actually contains.
const CAT_OBSESSION_ANCHORS: readonly string[] = [
  "box",
  "keyboard",
  "lap",
  "dinner",
];
const WFH_OBJECT_ANCHORS: readonly string[] = ["chair", "keyboard", "desk"];

function gate(entry: string): void {
  const chars: number = entry.length;
  const words: number = entry.trim().split(/\s+/).filter(Boolean).length;
  if (entry.trim().length === 0) {
    throw new Error("gate fail: entry is blank");
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("gate fail: entry must be a single line");
  }
  if (chars < 1 || chars > 130) {
    throw new Error(`gate fail: char count ${chars} outside 1-130`);
  }
  if (words < 14 || words > 22) {
    throw new Error(`gate fail: word count ${words} outside 14-22`);
  }
  const lower: string = entry.toLowerCase();
  if (!CAT_OBSESSION_ANCHORS.some((anchor) => lower.includes(anchor))) {
    throw new Error(
      "gate fail: entry has no cat-obsession anchor (box/keyboard/lap/dinner)",
    );
  }
  if (!WFH_OBJECT_ANCHORS.some((anchor) => lower.includes(anchor))) {
    throw new Error(
      "gate fail: entry has no WFH-object anchor (chair/keyboard/desk)",
    );
  }
}

gate(ENTRY);

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
