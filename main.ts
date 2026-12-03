// 2 A.M. Condensed-Milk Cheese Toast — The Midnight Toast Recipe Contest
// Writes the recipe text to /output/entry.txt (gate: 1-600 UTF-8 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `2 A.M. Condensed-Milk Cheese Toast

Take one thick slice of white bread and butter it generously, edge to edge, with salted butter. Lay a slice of sharp cheddar on top, then drizzle a thick ribbon of sweetened condensed milk over the cheese in a slow zigzag. Toast in a dry pan over medium heat, lid on, for 2 minutes, until the cheese melts into the milk and the bottom turns golden and crisp. Finish with a pinch of cinnamon. Eat it standing in the kitchen, warm, gooey, sweet and salty — the toast 2 a.m. was invented for.`;

mkdirSync("/output", { recursive: true });

// Gate guard: the contest requires 1–600 UTF-8 characters, so fail loudly
// instead of silently writing an over-long entry.
const charCount = [...RECIPE].length;
if (charCount < 1 || charCount > 600) {
  throw new Error(`Recipe is ${charCount} characters; contest gate is 1–600.`);
}
writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(`Wrote /output/entry.txt (${RECIPE.length} characters)`);
