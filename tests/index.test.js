import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const PKG_ROOT  = resolve(__dirname, '..');

test('package.json has required fields', () => {
  const pkg = JSON.parse(readFileSync(join(PKG_ROOT, 'package.json'), 'utf8'));
  assert.ok(pkg.name.startsWith('@'), 'name must be scoped');
  assert.ok(pkg.publishConfig?.access === 'public', 'publishConfig.access must be public');
  assert.ok(pkg.type === 'module', 'must be ESM');
  assert.ok(pkg.engines?.node, 'engines.node must be set');
  assert.ok(pkg.peerDependencies?.['@tyler.given/best-practices-content'], 'must peer-dep on content');
});

test('AGENTS.md exists and has required sections', () => {
  const p = join(PKG_ROOT, 'AGENTS.md');
  assert.ok(existsSync(p), 'AGENTS.md must exist');
  const content = readFileSync(p, 'utf8');
  assert.ok(content.includes('Socratic'), 'AGENTS.md must describe Socratic role');
  assert.ok(content.includes('Never @-mention') || content.includes('no auto-tagging') || content.includes('No auto-tagging'), 'AGENTS.md must prohibit auto-tagging');
  assert.ok(content.includes('F12') || content.includes('stateless') || content.includes('Stateless'), 'AGENTS.md must enforce statelessness');
});

test('CLAUDE.md exists and has required sections', () => {
  const p = join(PKG_ROOT, 'CLAUDE.md');
  assert.ok(existsSync(p), 'CLAUDE.md must exist');
  const content = readFileSync(p, 'utf8');
  assert.ok(content.includes('Socratic'), 'CLAUDE.md must describe Socratic role');
  assert.ok(content.includes('Never @-mention') || content.includes('no auto-tagging') || content.includes('No auto-tagging'), 'CLAUDE.md must prohibit auto-tagging');
});

test('rubber-duck instruction file has applyTo frontmatter', () => {
  const instructionsDir = join(PKG_ROOT, '.github', 'instructions');
  const files = readdirSync(instructionsDir).filter(f => f.endsWith('.instructions.md'));
  assert.ok(files.length > 0, 'at least one instruction file must exist');
  for (const file of files) {
    const content = readFileSync(join(instructionsDir, file), 'utf8');
    assert.ok(content.includes('applyTo:'), `${file} must have applyTo frontmatter`);
  }
});

test('bin/setup.js exists', () => {
  assert.ok(existsSync(join(PKG_ROOT, 'bin', 'setup.js')), 'bin/setup.js must exist');
  const content = readFileSync(join(PKG_ROOT, 'bin', 'setup.js'), 'utf8');
  assert.ok(content.includes('INIT_CWD'), 'setup.js must use INIT_CWD for target detection');
});

test('content/agent-definition.md exists', () => {
  assert.ok(existsSync(join(PKG_ROOT, 'content', 'agent-definition.md')), 'agent-definition.md must exist');
});
