#!/usr/bin/env node
/**
 * Theme Completeness & Sync Checker (Inspired by ATOM63 check-theme-authoring.mjs)
 * 1. Verifies every theme in src/design-system/themes/registry.ts defines dark & light
 *    modes with all 6 required levers.
 * 2. Verifies 1:1 sync between registry.ts theme IDs and [data-theme='...'] blocks
 *    in src/design-system/tokens/semantic.css.
 */
import fs from 'node:fs';
import path from 'node:path';

const REGISTRY_PATH = path.resolve('src/design-system/themes/registry.ts');
const SEMANTIC_PATH = path.resolve('src/design-system/tokens/semantic.css');

const REQUIRED_LEVERS = [
  'accent',
  'accentHover',
  'accentText',
  'surfaceTint',
  'cardRadius',
  'cardEdgeStyle',
];

const registrySrc = fs.readFileSync(REGISTRY_PATH, 'utf8');
const semanticSrc = fs.readFileSync(SEMANTIC_PATH, 'utf8');

// Extract theme IDs from THEME_REGISTRY
const idMatches = [...registrySrc.matchAll(/id:\s*'([a-z0-9-]+)'/g)].map((m) => m[1]);
const registryIds = [...new Set(idMatches)];

// Extract [data-theme='...'] IDs from semantic.css
const cssMatches = [...semanticSrc.matchAll(/\[data-theme='([a-z0-9-]+)'\]/g)].map((m) => m[1]);
const cssIds = [...new Set(cssMatches)];

const errors = [];

if (registryIds.length === 0) {
  errors.push('No themes found in src/design-system/themes/registry.ts');
}

// 1. Check 1:1 sync between registry.ts and semantic.css
for (const id of registryIds) {
  if (!cssIds.includes(id)) {
    errors.push(`Theme "${id}" exists in registry.ts but is missing [data-theme='${id}'] in semantic.css`);
  }
}
for (const id of cssIds) {
  if (!registryIds.includes(id)) {
    errors.push(`Orphan [data-theme='${id}'] in semantic.css is not registered in registry.ts`);
  }
}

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

// 2. Check every theme defines dark & light modes with all 6 required levers
for (const id of registryIds) {
  const themePos = registrySrc.search(new RegExp(`\\b${id}:\\s*\\{`));
  const themeBlock = themePos >= 0 ? extractBalancedBlock(registrySrc, themePos) : null;
  const modesPos = themeBlock ? themeBlock.search(/\bmodes:\s*\{/) : -1;
  const modesBlock = themeBlock && modesPos >= 0 ? extractBalancedBlock(themeBlock, modesPos) : null;
  if (!modesBlock) {
    errors.push(`Theme "${id}" is missing a valid modes: { dark, light } block`);
    continue;
  }
  for (const mode of ['dark', 'light']) {
    const modePos = modesBlock.search(new RegExp(`\\b${mode}:\\s*\\{`));
    const leverBlock = modePos >= 0 ? extractBalancedBlock(modesBlock, modePos) : null;
    if (!leverBlock) {
      errors.push(`Theme "${id}" is missing "${mode}" mode levers`);
      continue;
    }
    for (const lever of REQUIRED_LEVERS) {
      if (!new RegExp(`\\b${lever}:\\s*'[^']+'`).test(leverBlock)) {
        errors.push(`Theme "${id}" (${mode}) is missing required lever "${lever}"`);
      }
    }
  }
}

if (errors.length > 0) {
  console.error('❌ Theme completeness check failed:\n');
  for (const err of errors) console.error(`  - ${err}`);
  process.exit(1);
} else {
  console.log(
    `✅ Theme check passed (${registryIds.length} themes synced 1:1 with semantic.css, all ${REQUIRED_LEVERS.length} levers present in dark & light).`
  );
}
