// One sentence: the excuse for leaving someone on read.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I read it in the shower, composed a reply so perfect it deserved its own draft folder, and then my phone updated and took the masterpiece — and my courage — with it.";

function validate(text: string): string {
  const trimmed = text.trim();
  if (trimmed.length === 0) throw new Error("empty line");
  if (trimmed.includes("\n")) throw new Error("must be one sentence on one line");
  if (trimmed.includes("http") || trimmed.includes("@")) throw new Error("no links or handles");
  if ((trimmed.match(/[.!?]/g) ?? []).length !== 1) throw new Error("exactly one sentence");
  return trimmed;
}

const entry = validate(line);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
