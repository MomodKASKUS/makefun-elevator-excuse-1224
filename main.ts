// Elevator excuse entry, rebuilt for the make.fun one-line bounty.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 160;
const line =
  "Sorry, I drifted past floors 3 to 11 empty because yesterday you held 'close' on Mrs. Alvarez and her walker; I keep receipts, and today I collected.";

function check(text: string): string {
  const trimmed = text.trim();
  if (trimmed.length === 0) throw new Error("blank excuse");
  if (trimmed.length > LIMIT) throw new Error(`too long: ${trimmed.length}/${LIMIT}`);
  if (trimmed.includes("\n") || trimmed.includes("\r")) throw new Error("one line only");
  if (!/\bI\b/.test(trimmed)) throw new Error("elevator must speak as I");
  if (!/receipts/.test(trimmed)) throw new Error("keep the petty detail");
  return trimmed;
}

const excuse = check(line);
const folder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(folder, { recursive: true });
writeFileSync(join(folder, "entry.txt"), excuse + "\n", "utf8");
console.log(excuse);
console.log(`length ${excuse.length} of ${LIMIT}`);
