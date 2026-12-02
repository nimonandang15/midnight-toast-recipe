import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Midnight toast on one slice of bread and four ordinary pantry
// ingredients: butter, honey, chilli flakes, flaky salt. Quick, vivid,
// beginner-friendly — three minutes, one pan.
const entry =
  "Midnight Honey-Chilli Toast: one thick slice of white bread, 1 tbsp butter, 1 tbsp honey, a pinch of chilli flakes, a pinch of flaky salt. " +
  "Butter the bread edge to edge. Toast in a dry pan over medium heat, 2 minutes a side, until golden and crisp at the edges. " +
  "Drizzle with honey, scatter chilli flakes and salt. Eat at once, over the sink, while the butter is still molten. " +
  "The honey soaks into the crumb, the chilli wakes it up, the salt makes the sweetness sing — four pantry staples, one slice, three minutes, no washing up beyond the pan.";

// Gate: 1–600 characters, UTF-8, not only whitespace.
if (entry.length !== 544) {
  throw new Error(`expected 544 chars, got ${entry.length}`);
}
if (entry.trim().length === 0) {
  throw new Error("entry must not be blank");
}
// Brief: one slice of bread and at most four ordinary pantry ingredients.
if (!entry.includes("one thick slice of white bread")) {
  throw new Error("entry must start from a single slice of bread");
}
const pantry = ["butter", "honey", "chilli flakes", "flaky salt"];
for (const ingredient of pantry) {
  if (!entry.includes(ingredient)) {
    throw new Error(`entry is missing pantry ingredient: ${ingredient}`);
  }
}
if (pantry.length > 4) {
  throw new Error("entry must use at most four pantry ingredients");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");

// Hardening: read the file back and verify it round-trips byte-identical
// to the entry, with no trailing newline added by the write.
const roundTrip = readFileSync("/output/entry.txt", "utf8");
if (roundTrip !== entry) {
  throw new Error("round-trip mismatch: /output/entry.txt differs from entry");
}
if (roundTrip.endsWith("\n") || roundTrip.endsWith("\r")) {
  throw new Error("entry.txt must not end with a newline");
}
