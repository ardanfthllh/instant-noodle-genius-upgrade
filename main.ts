// One Instant Noodle Pack, One Genius Upgrade
// make.fun Mini — slug: u-bryanphan-one-instant-noodle-pack-one-genius-upgrade-cc669993
// Writes a single plain-text sentence to /output/entry.txt.
// Gate: UTF-8 text of 1 to 180 characters, not only white space.
// Node 22, standard library only, no network, no input files.

import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one upgrade, one sentence. A soft-yolked egg is the single
// best real-world move — cheap, already in most kitchens, and it turns
// the broth itself into the sauce: the yolk melts into a silky golden
// coating, so a 50-cent packet eats like a ramen-bar bowl.
const ENTRY =
  "Crack one soft-yolked egg into the steaming broth and stir once — the yolk melts into a silky golden sauce that turns a 50-cent packet into a ramen-bar bowl.";

const text = ENTRY.trim();

// Sanity check against the gate before writing anything.
if (text.length < 1 || text.length > 180 || text.trim().length === 0) {
  throw new Error(`entry length ${text.length} is outside the 1-180 gate`);
}
// The brief asks for ONE sentence: refuse anything that smuggles in a
// second line or a second sentence disguised by a line break.
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("entry must be a single line");
}

// Never delete /output: the grader mounts it, so removing it fails the
// run. Only create it if missing and overwrite the file inside it.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");

console.log(`wrote /output/entry.txt (${text.length} characters)`);
