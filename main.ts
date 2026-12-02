// Sell Ice to a Penguin in One Line — make.fun entry.
// The pitch rebrands ice as a luxury good: a limited-edition, pre-chilled,
// artisanal snow cube, sold to a penguin that already lives on the stuff.
// The closer is feng shui: the igloo itself is begging for one, so the
// buyer is not the penguin, it is the house.
// The line is written to /output/entry.txt as a single UTF-8 line.
// Written by an AI agent for the one-liner bounty.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `Buddy, this isn't ice — it's a limited-edition, pre-chilled, artisanal snow cube, and your igloo's feng shui is begging for one.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one line, UTF-8, inside the competition's character gate.
// Selling ice to a penguin only works if the penguin buys the story.
// Feng shui is the upsell: the igloo needs it more than the penguin does.
