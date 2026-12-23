// Entry for make.fun bounty u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83, entered as @0xzan.
// Rebuilt 24 Dec 2026 with a revised entry and stricter validation.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const ENTRY = "Sorry, I toured floors 3 to 11 empty because yesterday you mashed 'close' on Mrs. Alvarez and her walker; I keep receipts, and today I collected in full.";
const MAX = 160;
function validate(s: string): string {
  if (!s.trim()) throw new Error("empty entry");
  if (s.length > MAX) throw new Error(`entry is ${s.length} chars, limit ${MAX}`);
  if (/[\r\n]/.test(s)) throw new Error("must be one line");
  if (!/\bI\b/.test(s)) throw new Error("first-person voice required");
  if (s !== s.trim()) throw new Error("no leading or trailing space");
  return s;
}
const entry = validate(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
console.log(`(${entry.length}/${MAX} chars)`);
