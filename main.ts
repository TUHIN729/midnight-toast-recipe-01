// midnight-toast-recipe-01 — program/v1 entry for
// u-carbon-forge-the-midnight-toast-recipe-contest-561c0226
// Writes one short toast recipe to /output/entry.txt
// (1 slice of bread + 4 pantry ingredients, beginner-friendly).
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `Midnight Gur Toast

Take one thick slice of white bread. Melt a generous knob of ghee in a pan over medium heat and fry the bread until both sides turn deep gold and shatter-crisp at the edges. While it still sizzles, crumble a spoonful of date jaggery (gur) over the hot slice and let it melt into sticky amber pools. Dust with a pinch of ground cardamom, finish with a few flakes of salt, and eat it straight from the pan — warm, buttery, caramel-sweet, with a whisper of spice. Two minutes, one pan, no skill needed.`;

// The grader mounts /output root-owned: never remove the directory itself,
// only write (or clear) its contents.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(`Wrote /output/entry.txt (${RECIPE.length} chars)`);
