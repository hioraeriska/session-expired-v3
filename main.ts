import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, 102 characters. The irony is structural: the security
// lockout triggers at the precise moment the owner needs access to
// dispute or confirm a suspicious $900 charge. "For your security"
// is the polite corporate phrasing, but the effect is the opposite —
// it delays the only person who can answer the question, while the
// charge itself stays pending. The punch lands on the final word,
// "yours", which quietly shifts the burden of proof onto the owner:
// not "was this fraud?" but "prove it was not you."
const line =
  "Session expired for your security — please log in again to confirm whether that $900 charge was yours.";

const ENTRY_FILENAME = "entry.txt";
const EXPECTED_LENGTH = 102;

if (line.length !== EXPECTED_LENGTH) {
  throw new Error(`entry line must be ${EXPECTED_LENGTH} chars, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, ENTRY_FILENAME), line + "\n", "utf8");
