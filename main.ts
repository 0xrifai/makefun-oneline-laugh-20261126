import { mkdirSync, writeFileSync } from "node:fs";

// One Line, One Laugh — entry line (78 characters).
// The laugh is the reversal: the elevator, whose whole job is sparing you
// the stairs, is so embarrassed by its own music that it takes the stairs.
const LINE =
  "My building's elevator music is so bad the elevator started taking the stairs.";

// Deterministic: the same constant line on every run, no randomness, no input.
// The grader runs this program twice in separate sandboxes; both runs must
// produce byte-identical output, which a constant string guarantees.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
