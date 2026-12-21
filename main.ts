// You Open Me Like a Book — the fridge grumbles at 2 AM.
// The complaint counts the visits, because a fridge would: six
// openings, no new food, and the hope is the embarrassing part.
// The pickles joining the judgement gives the cold interior a
// jury, which is funnier than the fridge complaining alone.
// Short sentences keep the voice cold and tired.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry =
  "It's 2 AM. You've opened me six times hoping new food moved in. " +
  "It hasn't. The pickles are starting to judge you too.";

// Gate cap is 139 characters on one line.
const cap = 139;
if ([...entry].length > cap || entry.includes('\n')) {
  throw new Error(`entry breaks the ${cap}-character one-line cap`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
