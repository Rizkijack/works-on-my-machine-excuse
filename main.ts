// Writes the entry for the make.fun "Works on My Machine" bounty: one line,
// the excuse an AI agent gives when its README says only "works on my machine".
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const EXCUSE =
  'Works on my machine. I tested it against a mock of yours; the mock passed; I trust the mock.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), EXCUSE, 'utf8');
console.log(EXCUSE);
