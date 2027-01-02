#!/usr/bin/env node
/**
 * WCAG 2.1 Contrast Ratio Guardrail (Inspired by ATOM63 contrast checks)
 * Verifies every theme x mode combination meets AA contrast (>= 4.5:1) for:
 *   - Primary button text (accentText) on accent & accentHover
 *   - Primary & secondary text on page surfaceTint and theme-specific (or default) surfaceRaised
 */
import fs from 'node:fs';
import path from 'node:path';

const REGISTRY_PATH = path.resolve('src/design-system/themes/registry.ts');
const RAW_PATH = path.resolve('src/design-system/tokens/raw.css');

const registrySrc = fs.readFileSync(REGISTRY_PATH, 'utf8');
const rawSrc = fs.readFileSync(RAW_PATH, 'utf8');

function getRawHex(varName) {
  const m = rawSrc.match(new RegExp(`${varName}:\\s*(#[0-9a-fA-F]{6})`));
  if (!m) throw new Error(`Missing raw token ${varName}`);
  return m[1];
}

function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  return [
    parseInt(clean.slice(0, 2), 16) / 255,
    parseInt(clean.slice(2, 4), 16) / 255,
    parseInt(clean.slice(4, 6), 16) / 255,
  ];
}

function relativeLuminance(hex) {
  const [r, g, b] = hexToRgb(hex).map((c) =>
    c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
  );
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(hexA, hexB) {
  const l1 = relativeLuminance(hexA);
  const l2 = relativeLuminance(hexB);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

const MODE_SURFACES = {
  dark: {
    textPrimary: getRawHex('--raw-neutral-50'),
    textSecondary: getRawHex('--raw-neutral-300'),
    surfaceRaised: getRawHex('--raw-neutral-900'),
  },
  light: {
    textPrimary: getRawHex('--raw-neutral-950'),
    textSecondary: getRawHex('--raw-neutral-700'),
    surfaceRaised: getRawHex('--raw-neutral-0'),
  },
};

const AA_MIN = 4.5;
const idMatches = [...registrySrc.matchAll(/id:\s*'([a-z0-9-]+)'/g)].map((m) => m[1]);
const themeIds = [...new Set(idMatches)];

let checksRun = 0;
const failures = [];

function extractBalancedBlock(src, startIndex) {
  const openIdx = src.indexOf('{', startIndex);
  if (openIdx === -1) return null;
  let depth = 0;
  for (let i = openIdx; i < src.length; i++) {
    if (src[i] === '{') depth++;
    else if (src[i] === '}') {
      depth--;
      if (depth === 0) return src.slice(openIdx + 1, i);
    }
  }
  return null;
}

for (const id of themeIds) {
  const themePos = registrySrc.search(new RegExp(`\\b${id}:\\s*\\{`));
  const themeBlock = themePos >= 0 ? extractBalancedBlock(registrySrc, themePos) : null;
  const modesPos = themeBlock ? themeBlock.search(/\bmodes:\s*\{/) : -1;
  const modesBlock = themeBlock && modesPos >= 0 ? extractBalancedBlock(themeBlock, modesPos) : null;
  if (!modesBlock) continue;

  for (const mode of ['dark', 'light']) {
    const modePos = modesBlock.search(new RegExp(`\\b${mode}:\\s*\\{`));
    const block = modePos >= 0 ? extractBalancedBlock(modesBlock, modePos) : null;
    if (!block) continue;

    const getLever = (name) => block.match(new RegExp(`${name}:\\s*'(#[0-9a-fA-F]{6})'`))?.[1];
    const base = MODE_SURFACES[mode];
    const accent = getLever('accent');
    const accentHover = getLever('accentHover');
    const accentText = getLever('accentText');
    const accentInk = getLever('accentInk') ?? accent;
    const surfaceTint = getLever('surfaceTint');
    const surfaceRaised = getLever('surfaceRaised') ?? base.surfaceRaised;

    const pairs = [
      ['accentText on accent', accentText, accent],
      ['accentText on accentHover', accentText, accentHover],
      ['accentInk on surfaceTint', accentInk, surfaceTint],
      ['accentInk on surfaceRaised', accentInk, surfaceRaised],
      ['textPrimary on surfaceTint', base.textPrimary, surfaceTint],
      ['textSecondary on surfaceTint', base.textSecondary, surfaceTint],
      ['textPrimary on surfaceRaised', base.textPrimary, surfaceRaised],
      ['textSecondary on surfaceRaised', base.textSecondary, surfaceRaised],
    ];

    for (const [label, fg, bg] of pairs) {
      checksRun++;
      const ratio = contrastRatio(fg, bg);
      if (ratio < AA_MIN) {
        failures.push(
          `[${id} / ${mode}] ${label} (${fg} on ${bg}) = ${ratio.toFixed(2)}:1 (requires >= ${AA_MIN}:1)`
        );
      }
    }
  }
}

if (failures.length > 0) {
  console.error('❌ WCAG contrast check failed:\n');
  for (const f of failures) console.error(`  - ${f}`);
  process.exit(1);
} else {
  console.log(
    `✅ Contrast check passed (${checksRun} WCAG 2.1 AA pairs verified across ${themeIds.length} themes x 2 modes, all >= ${AA_MIN}:1).`
  );
}
