import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { syncThemes } from './sync-themes.mjs';

const VALID_THEMES = new Set([
  'lime',
  'emerald',
  'cyan',
  'cobalt',
  'violet',
  'magenta',
  'vermilion',
  'amber',
]);
const VALID_MODES = new Set(['dark', 'light']);
const VALID_EDGES = new Set(['crisp', 'hairline', 'accent']);

const SAVEABLE_LEVER_KEYS = [
  'accent',
  'accentHover',
  'accentText',
  'surfaceTint',
  'cardRadius',
  'cardEdgeStyle',
  'surfaceRaised',
  'surfaceSubtle',
  'borderSubtle',
  'borderStrong',
  'cardPadding',
  'controlRadius',
  'tagRadius',
  'tagPaddingX',
  'badgeRadius',
  'frameRadius',
  'casePadding',
  'gridGap',
  'typeHeadingSize',
  'typeTitleSize',
  'typeBodySize',
];

function findBalancedRange(src, startIndex) {
  const openIdx = src.indexOf('{', startIndex);
  if (openIdx === -1) return null;
  let depth = 0;
  for (let i = openIdx; i < src.length; i++) {
    if (src[i] === '{') depth++;
    else if (src[i] === '}') {
      depth--;
      if (depth === 0) return { start: openIdx + 1, end: i };
    }
  }
  return null;
}

function updateRegistryFile(rootDir, theme, mode, levers) {
  const filePath = path.resolve(rootDir, 'src/design-system/themes/registry.ts');
  const src = fs.readFileSync(filePath, 'utf8');

  const themePos = src.search(new RegExp(`\\b${theme}:\\s*\\{`));
  const themeRange = themePos >= 0 ? findBalancedRange(src, themePos) : null;
  if (!themeRange) throw new Error(`Theme "${theme}" not found in registry.ts`);

  const themeSlice = src.slice(themeRange.start, themeRange.end);
  const modesRelPos = themeSlice.search(/\bmodes:\s*\{/);
  const modesRange =
    modesRelPos >= 0 ? findBalancedRange(src, themeRange.start + modesRelPos) : null;
  if (!modesRange) throw new Error(`modes block not found for "${theme}"`);

  const modesSlice = src.slice(modesRange.start, modesRange.end);
  const modeRelPos = modesSlice.search(new RegExp(`\\b${mode}:\\s*\\{`));
  const modeRange =
    modeRelPos >= 0 ? findBalancedRange(src, modesRange.start + modeRelPos) : null;
  if (!modeRange) throw new Error(`mode "${mode}" not found for "${theme}"`);

  let block = src.slice(modeRange.start, modeRange.end);

  for (const key of SAVEABLE_LEVER_KEYS) {
    const val = key === 'accentHover' ? levers.accentHover ?? levers.accent : levers[key];
    if (typeof val !== 'string' || !val) continue;
    const keyRe = new RegExp(`(\\b${key}:\\s*')[^']*(')`);
    if (keyRe.test(block)) {
      block = block.replace(keyRe, `$1${val}$2`);
    } else {
      block = `${block.trimEnd()}\n        ${key}: '${val}',\n      `;
    }
  }

  const nextSrc = src.slice(0, modeRange.start) + block + src.slice(modeRange.end);
  fs.writeFileSync(filePath, nextSrc, 'utf8');
}

/**
 * Dev-only Vite plugin:
 * - POST /__studio/save-theme: writes registry.ts (SSOT) -> syncThemes -> check:ds
 * - POST /__studio/save-layers: writes raw.css & components.css -> check:ds
 * - POST /__studio/save-firefly-stage: writes firefly-stage-config.json
 */
export function studioSavePlugin() {
  return {
    name: 'studio-save-theme',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/__studio/save-theme', (req, res, next) => {
        if (req.method !== 'POST') return next();

        let body = '';
        req.on('data', (chunk) => {
          body += chunk;
        });
        req.on('end', () => {
          res.setHeader('Content-Type', 'application/json');
          try {
            const payload = JSON.parse(body);
            const { theme, mode, levers } = payload;

            if (!VALID_THEMES.has(theme) || !VALID_MODES.has(mode)) {
              res.statusCode = 400;
              res.end(JSON.stringify({ ok: false, output: 'Invalid theme or mode.' }));
              return;
            }
            if (!VALID_EDGES.has(levers?.cardEdgeStyle)) {
              res.statusCode = 400;
              res.end(JSON.stringify({ ok: false, output: 'Invalid cardEdgeStyle.' }));
              return;
            }

            const rootDir = server.config.root;
            updateRegistryFile(rootDir, theme, mode, levers);
            syncThemes(rootDir);

            let checkOk = true;
            let output = '';
            try {
              output = execSync('npm run check:ds', {
                cwd: rootDir,
                encoding: 'utf8',
                stdio: ['ignore', 'pipe', 'pipe'],
              });
            } catch (err) {
              checkOk = false;
              output = [err.stdout, err.stderr].filter(Boolean).join('\n');
            }

            res.statusCode = 200;
            res.end(JSON.stringify({ ok: checkOk, saved: true, output }));
          } catch (err) {
            res.statusCode = 500;
            res.end(
              JSON.stringify({
                ok: false,
                saved: false,
                output: err instanceof Error ? err.message : String(err),
              })
            );
          }
        });
      });

      server.middlewares.use('/__studio/save-firefly-stage', (req, res, next) => {
        if (req.method !== 'POST') return next();

        let body = '';
        req.on('data', (chunk) => {
          body += chunk;
        });
        req.on('end', () => {
          res.setHeader('Content-Type', 'application/json');
          try {
            const payload = JSON.parse(body);
            if (typeof payload?.unifiedWidth !== 'number' || typeof payload?.scenes !== 'object') {
              res.statusCode = 400;
              res.end(JSON.stringify({ ok: false, message: 'Invalid stage config payload.' }));
              return;
            }
            const targetPath = path.resolve(
              server.config.root,
              'src/content/firefly-stage-config.json'
            );
            fs.writeFileSync(targetPath, `${JSON.stringify(payload, null, 2)}\n`, 'utf8');
            res.statusCode = 200;
            res.end(
              JSON.stringify({
                ok: true,
                message: 'Saved to src/content/firefly-stage-config.json',
              })
            );
          } catch (err) {
            res.statusCode = 500;
            res.end(
              JSON.stringify({
                ok: false,
                message: err instanceof Error ? err.message : String(err),
              })
            );
          }
        });
      });

      server.middlewares.use('/__studio/save-layers', (req, res, next) => {
        if (req.method !== 'POST') return next();

        let body = '';
        req.on('data', (chunk) => {
          body += chunk;
        });
        req.on('end', () => {
          res.setHeader('Content-Type', 'application/json');
          try {
            const payload = JSON.parse(body);
            const rawTokens = payload?.layer1 ?? {};
            const compTokens = payload?.layer3 ?? {};
            const rootDir = server.config.root;

            const patchCssFile = (relPath, tokenMap) => {
              const filePath = path.resolve(rootDir, relPath);
              let src = fs.readFileSync(filePath, 'utf8');
              for (const [prop, val] of Object.entries(tokenMap)) {
                if (typeof prop !== 'string' || !prop.startsWith('--') || typeof val !== 'string') {
                  continue;
                }
                const re = new RegExp(`(${prop}:\\s*)[^;]+(;)`);
                if (re.test(src)) {
                  src = src.replace(re, `$1${val}$2`);
                }
              }
              fs.writeFileSync(filePath, src, 'utf8');
            };

            patchCssFile('src/design-system/tokens/raw.css', rawTokens);
            patchCssFile('src/design-system/tokens/components.css', compTokens);

            let checkOk = true;
            let output = '';
            try {
              output = execSync('npm run check:ds', {
                cwd: rootDir,
                encoding: 'utf8',
                stdio: ['ignore', 'pipe', 'pipe'],
              });
            } catch (err) {
              checkOk = false;
              output = [err.stdout, err.stderr].filter(Boolean).join('\n');
            }

            res.statusCode = 200;
            res.end(JSON.stringify({ ok: checkOk, saved: true, output }));
          } catch (err) {
            res.statusCode = 500;
            res.end(
              JSON.stringify({
                ok: false,
                saved: false,
                output: err instanceof Error ? err.message : String(err),
              })
            );
          }
        });
      });
    },
  };
}
