#!/usr/bin/env node
/**
 * Idempotent setup: copies agent files to target project root and
 * .github/instructions/. Safe to re-run; uses BEGIN/END markers.
 *
 * Usage:  node ./bin/setup.js          (auto, via postinstall)
 *         npx @tyler.given/best-practices-rubber-duck   (manual)
 */
import { readFileSync, writeFileSync, existsSync, mkdirSync, copyFileSync } from 'node:fs';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const PKG_ROOT  = resolve(__dirname, '..');
const TARGET    = process.env.INIT_CWD || process.cwd();

const BEGIN = '<!-- BEGIN best-practices-rubber-duck -->';
const END   = '<!-- END best-practices-rubber-duck -->';

function injectOrReplace(destPath, content) {
  if (!existsSync(destPath)) {
    writeFileSync(destPath, `${BEGIN}\n${content}\n${END}\n`, 'utf8');
    return 'created';
  }
  let existing = readFileSync(destPath, 'utf8');
  const hasBegin = existing.includes(BEGIN);
  const hasEnd   = existing.includes(END);
  if (hasBegin && hasEnd) {
    existing = existing.replace(
      new RegExp(`${BEGIN}[\\s\\S]*?${END}`),
      `${BEGIN}\n${content}\n${END}`
    );
    writeFileSync(destPath, existing, 'utf8');
    return 'updated';
  }
  // Partial or missing — append fresh block
  const cleaned = existing
    .replace(new RegExp(`${BEGIN}[\\s\\S]*$`), '')
    .replace(new RegExp(`${END}[\\s\\S]*$`), '')
    .trimEnd();
  writeFileSync(destPath, `${cleaned}\n\n${BEGIN}\n${content}\n${END}\n`, 'utf8');
  return 'repaired';
}

function copyFlat(src, dest) {
  if (!existsSync(dest)) {
    copyFileSync(src, dest);
    return 'created';
  }
  const srcContent  = readFileSync(src, 'utf8');
  const destContent = readFileSync(dest, 'utf8');
  if (srcContent === destContent) return 'skipped';
  copyFileSync(src, dest);
  return 'updated';
}

// --- Copy standalone agent persona files ---
for (const file of ['AGENTS.md', 'CLAUDE.md']) {
  const status = copyFlat(join(PKG_ROOT, file), join(TARGET, file));
  console.log(`best-practices-rubber-duck: ${file} ${status}`);
}

// --- Copy instruction files ---
const instructionsSrc  = join(PKG_ROOT, '.github', 'instructions');
const instructionsDest = join(TARGET, '.github', 'instructions');
mkdirSync(instructionsDest, { recursive: true });

for (const file of ['rubber-duck.instructions.md', 'commits.instructions.md']) {
  const status = copyFlat(join(instructionsSrc, file), join(instructionsDest, file));
  console.log(`best-practices-rubber-duck: .github/instructions/${file} ${status}`);
}
