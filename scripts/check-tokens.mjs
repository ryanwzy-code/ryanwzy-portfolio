#!/usr/bin/env node
/**
 * Token & Layer Boundary Guardrail Checker (ATOM63 Foundation)
 * Scans src/components/, src/studio/, src/App.css, and src/App.tsx to prevent:
 *   1. Hardcoded #hex or rgb()/rgba() colors
 *   2. Direct Layer 1 (--raw-*) bypass inside UI components / page CSS
 *   3. Ad-hoc color-mix() magic percentages inside UI components / page CSS
 */
import fs from 'node:fs';
import path from 'node:path';

const TARGET_DIRS = [
  path.resolve('src/design-system/primitives'),
  path.resolve('src/design-system/containers'),
  path.resolve('src/design-system/identity'),
  path.resolve('src/features'),
  path.resolve('src/studio'),
];
const TARGET_FILES = [path.resolve('src/App.css'), path.resolve('src/App.tsx')];

const CHECKS = [
  { name: 'raw color', re: /#[0-9a-fA-F]{3,8}\b|rgba?\(/g },
  { name: 'Layer 1 (--raw-*) bypass', re: /var\(--raw-[a-z0-9-]+\)/g },
  { name: 'ad-hoc color-mix()', re: /color-mix\(/g },
];

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  return entries.flatMap((e) => {
    const full = path.join(dir, e.name);
    return e.isDirectory() ? walk(full) : [full];
  });
}

const files = [
  ...TARGET_DIRS.flatMap((d) => walk(d)).filter((f) => /\.(tsx?|css)$/.test(f)),
  ...TARGET_FILES.filter((f) => fs.existsSync(f)),
];

let violations = 0;

for (const file of files) {
  const lines = fs.readFileSync(file, 'utf8').split('\n');
  lines.forEach((line, idx) => {
    for (const check of CHECKS) {
      const matches = line.match(check.re);
      if (matches) {
        violations += matches.length;
        console.error(
          `[token-check] ${path.relative(process.cwd(), file)}:${idx + 1} -> ${check.name}: ${matches.join(', ')}`
        );
      }
    }
  });
}

if (violations > 0) {
  console.error(
    `\n❌ Found ${violations} design-system boundary violation(s). Use Layer 2/3 semantic tokens instead.`
  );
  process.exit(1);
} else {
  console.log(
    `✅ Token & layer check passed (${files.length} files scanned, 0 raw colors, 0 --raw-* bypasses, 0 ad-hoc color-mix).`
  );
}
