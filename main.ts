import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, 102 characters: the lockout meant to protect the account
// arrives exactly when the owner must answer for the charge, and the
// punch sits on the last word.
const line =
  "Session expired for your security — please log in again to confirm whether that $900 charge was yours.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
