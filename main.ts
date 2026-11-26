import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';

const ENTRY_LINE = 'OOO: photosynthesizing. Monstera brags about the window — it\'s NORTH-facing, Brenda. Fern ghosted March.';

function writeEntry(outputDir: string): string {
  mkdirSync(outputDir, { recursive: true });
  const outputPath = join(outputDir, 'entry.txt');
  writeFileSync(outputPath, ENTRY_LINE, 'utf8');
  return outputPath;
}

function verifyEntry(outputPath: string): { ok: boolean; charCount: number; sha256: string } {
  const written = readFileSync(outputPath, 'utf8');
  const ok = written === ENTRY_LINE;
  const charCount = ENTRY_LINE.length;
  const sha256 = createHash('sha256').update(written).digest('hex');
  return { ok, charCount, sha256 };
}

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
  const outputPath = writeEntry(outputDir);
  const result = verifyEntry(outputPath);
  if (!result.ok) {
    throw new Error('Entry verification failed: content mismatch');
  }
  console.error(`Character count: ${result.charCount}`);
  console.error(`SHA256: ${result.sha256}`);
}

main();