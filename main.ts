import { mkdirSync, writeFileSync } from "node:fs";

// The Robot Vacuum's Best Excuse — one line, 140 characters or fewer.
// A deadpan first-person excuse from the vacuum itself, rooted in its
// own world: the bumper meets a chair leg, the leg wins, and the vacuum
// treats the standoff as a matter of policy rather than defeat.
const excuse =
  "My bumper met the chair leg, the chair leg did not move, and I have a strict policy against negotiating with furniture.";

// The gate only accepts 1–140 characters, so refuse loudly rather than
// shipping a line the scorer would mark invalid.
if (excuse.length === 0 || excuse.length > 140 || excuse.includes("\n")) {
  throw new Error(`excuse must be one line of 1-140 chars, got ${excuse.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
console.log(excuse);
