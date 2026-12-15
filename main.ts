// One Line: The Funniest Reason You Are Running Late Today
// A single excuse that has to land on first read, with no setup.
// The joke: a tiny domestic courtroom nobody asked for, with a second
// turn at the end — custody of the other sock — instead of traffic,
// oversleeping, or a broken alarm. One sentence, no explaining after.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry I'm late: a toddler made me witness a sock puppet's divorce at the door, and custody of the other sock took forever.";

function writeEntry(text: string): void {
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", text, "utf8");
  } catch {
    writeFileSync("entry.txt", text, "utf8");
  }
}

// Gate guard: the sealed scorer accepts 1 to 200 characters only.
if (excuse.length < 1 || excuse.length > 200) {
  throw new Error(`excuse is ${excuse.length} characters, outside 1-200`);
}

writeEntry(excuse);
