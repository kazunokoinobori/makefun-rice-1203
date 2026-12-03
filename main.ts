// The Seriously Upgraded Fried Rice Recipe — make.fun entry.
// The "recipe" is the joke: exact amounts, one deadpan rule, no earnest
// cooking advice. The program writes the single-line recipe to
// /output/entry.txt, where the judge reads it.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname } from "node:path";

// Ingredients as inventory, method as a standing order. The smoke alarm
// filing a report is the only garnish this recipe needs — the upgrade
// is bureaucratic, not culinary, and the rule is never explained.
const recipe = [
  "Day-old rice, 2 cups.",
  "Egg, 1.",
  "Soy, 2 tbsp.",
  "Garlic, 3 cloves.",
  "Wok, smoking hot.",
  "Fry 4 minutes, never stir twice in a row,",
  "serve before the smoke alarm files its report.",
].join(" ");

const out = process.env.MAKEFUN_ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, recipe, "utf8");
chmodSync(out, 0o644);
console.log(recipe);
