// One Line: The Funniest Excuse for Being Late
// A single deadpan excuse, written deterministically to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The ransom was small, specific, and non-negotiable. He got the cookie.
const excuse =
  "Sorry, a toddler held my car keys hostage over the toilet, demanded a cookie, and won.";

function validate(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

validate(excuse);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
console.log(excuse);
