import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const setup = "Sorry I'm late — my toddler hid my keys in the fridge, negotiated their release for 14 grapes, ";
const kicker = "and the fridge, frankly, backed him.";
const entry = setup + kicker;

if (entry.trim().length === 0) throw new Error("Entry must not be blank");
// Reject ASCII and Unicode line breaks, including NEXT LINE.
if (/[\r\n\v\f\u0085\u2028\u2029]/u.test(entry)) throw new Error("Entry must be a single line");
if ([...entry].length > 200) throw new Error("Entry must be at most 200 characters");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
// Deliberately omit a trailing newline to preserve the exact entry bytes.
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
