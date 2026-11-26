// One Star, Five Stars for the Food — alien tourist's one-star review of Earth.
// The entry: one sentence, 134 characters, complaint + food compliment in one turn.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "One star: the gravity snapped my third antenna, the locals queue politely for misery, but the noodles alone justify the crash-landing.";

// Gate: UTF-8 text, 1-200 chars, not only whitespace, exactly one sentence.
const trimmed = ENTRY.trim();
if (trimmed.length < 1 || trimmed.length > 200) {
  throw new Error(`entry length ${trimmed.length} outside 1-200`);
}
if (!trimmed || trimmed.split(".").filter(Boolean).length !== 1) {
  throw new Error("entry must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
