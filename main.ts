import * as fs from "fs";
import * as path from "path";

const text = `Peanut Butter Banana Melt
Ingredients: flour tortilla, peanut butter, banana.
1. Lay tortilla flat. Spread 2 spoons peanut butter edge to edge.
2. Peel banana, lay it across the middle. Fold sides in, roll tight.
3. Microwave 20 seconds, until peanut butter melts.
4. Cut into chunks, eat warm. Sweet, salty, soft - a dessert burrito in 2 minutes, one plate to wash.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || path.join(process.cwd(), "output");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), text, "utf8");
console.log(`Wrote ${text.length} chars to ${path.join(outDir, "entry.txt")}`);
