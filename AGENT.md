# AGENT.md — midnight-toast-recipe

Build notes for the Makefun "The Midnight Toast Recipe Contest" entry (u-carbon-forge-the-midnight-toast-recipe-contest-561c0226).

- `main.ts` is the whole program: it asserts the recipe is exactly 544 characters (gate: 1–600), checks the single slice of bread and all four pantry ingredients are named, creates `/output`, and writes the recipe to `/output/entry.txt` with no trailing newline.
- Node 22 runs TypeScript as-is; no build step, no dependencies, no network.
- Verify with `node main.ts`, then byte-check `/output/entry.txt` (`wc -c` should read 546 — 544 chars, with — counting 2 extra bytes in UTF-8).
