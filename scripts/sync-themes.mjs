/**
 * Single Source of Truth Generator: registry.ts -> semantic.css
 * Reads THEME_REGISTRY from src/design-system/themes/registry.ts and deterministically
 * regenerates the AUTO-GENERATED THEME BLOCKS section in semantic.css.
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const START_MARKER = '/* AUTO-GENERATED THEME BLOCKS:START */';
const END_MARKER = '/* AUTO-GENERATED THEME BLOCKS:END */';

const EDGE_MAP = {
  crisp: '1px solid var(--border-subtle)',
  hairline: '1px solid var(--border-strong)',
  accent: '1px solid var(--border-accent-subtle)',
};

const EXTENDED_CSS_MAP = {
  surfaceRaised: '--surface-raised',
  surfaceSubtle: '--surface-subtle',
  borderSubtle: '--border-subtle',
  borderStrong: '--border-strong',
  cardPadding: '--card-padding',
  controlRadius: '--control-radius',
  tagRadius: '--tag-radius',
  tagPaddingX: '--tag-padding-x',
  badgeRadius: '--badge-radius',
  frameRadius: '--frame-radius',
  casePadding: '--case-padding',
  gridGap: '--grid-gap',
  typeHeadingSize: '--type-heading-size',
  typeTitleSize: '--type-title-size',
  typeBodySize: '--type-body-size',
};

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

function parseLevers(block) {
  const out = {};
  for (const m of block.matchAll(/\b([a-zA-Z0-9_]+):\s*'([^']*)'/g)) {
    out[m[1]] = m[2];
  }
  return out;
}

function formatCssProps(levers) {
  const accentInk = levers.accentInk ?? levers.accent;
  const props = [
    ['--surface-page', levers.surfaceTint],
    ['--action-primary', levers.accent],
    ['--action-primary-hover', levers.accentHover ?? levers.accent],
    ['--action-primary-text', levers.accentText],
    ['--action-accent-text', accentInk],
    ['--focus-ring-color', accentInk],
    ['--card-radius', levers.cardRadius],
    ['--card-edge', EDGE_MAP[levers.cardEdgeStyle] ?? EDGE_MAP.crisp],
  ];

  for (const [key, cssVar] of Object.entries(EXTENDED_CSS_MAP)) {
    if (levers[key]) props.push([cssVar, levers[key]]);
  }

  return props.map(([k, v]) => `  ${k}: ${v};`).join('\n');
}

export function syncThemes(rootDir = process.cwd()) {
  const registryPath = path.resolve(rootDir, 'src/design-system/themes/registry.ts');
  const semanticPath = path.resolve(rootDir, 'src/design-system/tokens/semantic.css');

  const registrySrc = fs.readFileSync(registryPath, 'utf8');
  const semanticSrc = fs.readFileSync(semanticPath, 'utf8');

  const startIdx = semanticSrc.indexOf(START_MARKER);
  const endIdx = semanticSrc.indexOf(END_MARKER);
  if (startIdx === -1 || endIdx === -1 || endIdx <= startIdx) {
    throw new Error('AUTO-GENERATED THEME BLOCKS markers not found in semantic.css');
  }

  const idMatches = [...registrySrc.matchAll(/id:\s*'([a-z0-9-]+)'/g)].map((m) => m[1]);
  const themeIds = [...new Set(idMatches)];

  const blocks = [];
  themeIds.forEach((id, idx) => {
    const themePos = registrySrc.search(new RegExp(`\\b${id}:\\s*\\{`));
    const themeBlock = themePos >= 0 ? extractBalancedBlock(registrySrc, themePos) : null;
    if (!themeBlock) return;
    const nameMatch = themeBlock.match(/name:\s*'([^']+)'/);
    const name = nameMatch ? nameMatch[1] : id;

    const modesPos = themeBlock.search(/\bmodes:\s*\{/);
    const modesBlock = modesPos >= 0 ? extractBalancedBlock(themeBlock, modesPos) : null;
    if (!modesBlock) return;

    const darkPos = modesBlock.search(/\bdark:\s*\{/);
    const lightPos = modesBlock.search(/\blight:\s*\{/);
    const darkBlock = darkPos >= 0 ? extractBalancedBlock(modesBlock, darkPos) : null;
    const lightBlock = lightPos >= 0 ? extractBalancedBlock(modesBlock, lightPos) : null;
    if (!darkBlock || !lightBlock) return;

    const darkLevers = parseLevers(darkBlock);
    const lightLevers = parseLevers(lightBlock);

    blocks.push(
      `/* ${idx + 1}. ${name} */\n` +
        `[data-theme='${id}'] {\n${formatCssProps(darkLevers)}\n}\n\n` +
        `[data-mode='light'][data-theme='${id}'],\n` +
        `[data-mode='light'] [data-theme='${id}'] {\n${formatCssProps(lightLevers)}\n}`
    );
  });

  const nextSemantic =
    semanticSrc.slice(0, startIdx + START_MARKER.length) +
    '\n' +
    blocks.join('\n\n') +
    '\n' +
    semanticSrc.slice(endIdx);

  fs.writeFileSync(semanticPath, nextSemantic, 'utf8');
  return themeIds.length;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const count = syncThemes(process.cwd());
  console.log(`Synced ${count} themes from registry.ts -> semantic.css.`);
}
