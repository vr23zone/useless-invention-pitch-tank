import { mkdirSync, writeFileSync } from "node:fs";

// The one and only pitch this program exists to deliver: BrushBuddy,
// a toothbrush that reports you to your dentist every time you skip
// brushing. It does not brush better. It just tells on you.
const PITCH =
  "Investors, BrushBuddy texts your dentist every time you skip brushing — it's not a toothbrush, it's a snitch with bristles, and it already told him about Tuesday.";

function deliverPitch(): void {
  // The grader reads exactly one file; write the pitch as UTF-8 with
  // no trailing newline so the entry is the pitch and nothing else.
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", PITCH, "utf8");
}

deliverPitch();
process.exit(0);
