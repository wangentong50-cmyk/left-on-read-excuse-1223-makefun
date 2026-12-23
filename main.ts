import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I read it so hard my phone needed a moment to recover, and by the time it did, replying felt like a sequel nobody asked for.";

function validate(text: string): void {
  if (text.length === 0 || text.length > 280) {
    throw new Error(`sentence must be 1-280 characters, got ${text.length}`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  const terminators = text.match(/[.!?]+(?=\s|$)/g) ?? [];
  if (terminators.length !== 1 || !/[.!?]$/.test(text)) {
    throw new Error("entry must be exactly one sentence");
  }
  if (/https?:\/\/|www\.|@\w/.test(text)) {
    throw new Error("entry must not contain links or handles");
  }
  if (text !== text.trim() || /\s{2,}/.test(text) || !/^[A-Z]/.test(text)) {
    throw new Error("entry must be trimmed, single-spaced, and start capitalized");
  }
}

validate(line);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
