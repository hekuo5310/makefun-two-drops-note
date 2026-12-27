// Homeopathic Coffee — entry for u-bryanphan-two-drops-left-the-passive-aggressive-69c8dd98.
// Two drops, rebranded as alternative medicine.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The submitted sentence, kept exactly as written.
const line = "To whoever left two drops: congratulations, you've invented homeopathic coffee. The pot now accepts donations of actual coffee and basic decency.";

// Re-check the kit gate at runtime so a bad edit fails here, not later.
const cap = 180;
if ([...line].length > cap || line.includes('\n')) {
  throw new Error(`line breaks the ${cap}-character one-line gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), line, 'utf8');
