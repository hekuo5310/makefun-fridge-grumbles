// You Open Me Like a Book — entry for u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Draft notes: the line is built to land in one read, with the
// specific detail doing the work instead of a generic setup.
// The cap check below mirrors the bounty gate so a local run
// fails loudly rather than handing in an over-long entry.
const entry = "It's 2 AM. You've opened me six times hoping new food moved in. It hasn't. The pickles are starting to judge you too.";

const cap = 139;
if ([...entry].length > cap) {
  throw new Error(`entry is ${[...entry].length} characters, cap is ${cap}`);
}

// Local runs can redirect output; the grader uses /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
