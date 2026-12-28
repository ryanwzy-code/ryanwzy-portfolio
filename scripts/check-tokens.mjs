#!/usr/bin/env node
/**
 * Token Guardrail Checker (ATOM63 Essay 02 & 05)
 * Scans src/components/ for hardcoded hex colors or ad-hoc rgba() so neither
 * humans nor AI agents bypass the 3-layer Design System.
 */
import fs from 'node:fs';
import path from 'node:path';

const TARGET_DIR = path.resolve('src/components');
const RAW_COLOR_RE = /#[0-9a-fA-F]{3,8}\b|rgba?\(/g;

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  return entries.flatMap((e) => {
    const full = path.join(dir, e.name);
    return e.isDirectory() ? walk(full) : [full];
  });
}

const files = walk(TARGET_DIR).filter((f) => /\.(tsx?|css)$/.test(f));
let violations = 0;

for (const file of files) {
  const lines = fs.readFileSync(file, 'utf8').split('\n');
  lines.forEach((line, idx) => {
    const matches = line.match(RAW_COLOR_RE);
    if (matches) {
      violations += matches.length;
      console.error(
        `[token-check] ${path.relative(process.cwd(), file)}:${idx + 1} -> raw color found: ${matches.join(', ')}`
      );
    }
  });
}

if (violations > 0) {
  console.error(`\n❌ Found ${violations} raw color violation(s). Use Layer 2/3 semantic tokens instead.`);
  process.exit(1);
} else {
  console.log(`✅ Token check passed (${files.length} component files scanned, 0 raw color leaks).`);
}
