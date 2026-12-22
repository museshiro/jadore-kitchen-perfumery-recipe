import { mkdirSync, writeFileSync } from "node:fs";

const entry: string = `Golden Hour, a J'adore-inspired kitchen perfume (not the original formula). Makes one 10 ml spray, about 15% strength. You need a dark glass spray bottle, dropper pipettes, and pre-diluted fragrance oils for each note. Base: musk 3 drops, vanilla 2, cedar 1, blackberry 1. Heart: jasmine 4, lily-of-the-valley 3, tuberose 1, freesia 2, rose 2, orchid 1, plum 1, violet 1. Top: pear 2, melon 1, magnolia 1, peach 1, mandarin 1, bergamot 2. That's 30 drops total (about 1.5 ml); top up with 8.5 ml perfumer's alcohol. Add the base drops to the bottle first, then the heart, then the top, swirling gently between layers. Cap, shake softly, and let it macerate 14 days in a dark cupboard, shaking daily. Patch-test one spray on your inner forearm and wait 24 hours; stop if it irritates. Keep away from flames—alcohol is flammable.`;

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", entry, "utf8");
} catch {
  try {
    writeFileSync("entry.txt", entry, "utf8");
  } catch {
    // Nothing else to try; never delete any output directory.
  }
}

console.log(`Wrote ${entry.length} characters.`);
