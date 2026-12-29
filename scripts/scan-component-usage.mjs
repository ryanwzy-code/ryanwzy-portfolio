/**
 * Real Component Usage Scanner -> src/studio/component-usage.json
 * Scans production code (excluding src/studio/) for every JSX usage of all
 * Design System Primitives, Containers, Bento Widgets, and Case Carriers.
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const COMPONENTS = [
  { name: 'Card', group: 'Primitives', studioSection: 'studio-sec-primitives' },
  { name: 'Button', group: 'Primitives', studioSection: 'studio-sec-primitives' },
  { name: 'Badge', group: 'Primitives', studioSection: 'studio-sec-primitives' },
  { name: 'Tag', group: 'Primitives', studioSection: 'studio-sec-primitives' },
  { name: 'SectionHeader', group: 'Containers', studioSection: 'studio-sec-containers' },
  { name: 'MediaFrame', group: 'Containers', studioSection: 'studio-sec-containers' },
  { name: 'ReelStage', group: 'Containers', studioSection: 'studio-sec-containers' },
  { name: 'ProjectTile', group: 'Containers', studioSection: 'studio-sec-containers' },
  { name: 'DeviceStage', group: 'Containers', studioSection: 'studio-sec-containers' },
  { name: 'CaseShell', group: 'Containers', studioSection: 'studio-sec-containers' },
  { name: 'MediaGrid', group: 'Containers', studioSection: 'studio-sec-containers' },
  { name: 'WidgetGrid', group: 'Bento Widgets', studioSection: 'studio-sec-widgets' },
  { name: 'WidgetShell', group: 'Bento Widgets', studioSection: 'studio-sec-widgets' },
  { name: 'StatWidget', group: 'Bento Widgets', studioSection: 'studio-sec-widgets' },
  { name: 'MediaWidget', group: 'Bento Widgets', studioSection: 'studio-sec-widgets' },
  { name: 'ComparisonSplit', group: 'Case Carriers', studioSection: 'studio-sec-carriers' },
  { name: 'ShowcaseGallery', group: 'Case Carriers', studioSection: 'studio-sec-carriers' },
  { name: 'ChapterReel', group: 'Case Carriers', studioSection: 'studio-sec-carriers' },
];

const CASE_EXAMPLES_BY_COMPONENT = {
  ComparisonSplit: [
    { label: 'BeStar Case (A/B)', view: 'portfolio', caseId: 'bestar' },
    { label: 'Flipos Case (Loops)', view: 'portfolio', caseId: 'flipos' },
  ],
  ShowcaseGallery: [
    { label: 'Jollying Case (12 GIFs)', view: 'portfolio', caseId: 'jollying' },
    { label: 'Playground 3D (14 Stills)', view: 'portfolio', caseId: 'playground-3d' },
    { label: 'CA22 Case (Cel Loops)', view: 'portfolio', caseId: 'ca22' },
  ],
  ChapterReel: [
    { label: 'TikTok Case (4 Pillars)', view: 'portfolio', caseId: 'tiktok' },
    { label: 'Creative Repo (16 Clips)', view: 'portfolio', caseId: 'repo-proposals' },
    { label: 'CA22 Case (Trailers)', view: 'portfolio', caseId: 'ca22' },
  ],
  ReelStage: [
    { label: 'GTN9 Case (Launch Film)', view: 'portfolio', caseId: 'gtn9' },
    { label: 'MASOOMAKE Case (Film)', view: 'portfolio', caseId: 'masoomake' },
    { label: 'Ant Fortune Case', view: 'portfolio', caseId: 'ant-fortune' },
  ],
  StatWidget: [
    { label: 'TikTok Case (Metrics)', view: 'portfolio', caseId: 'tiktok' },
    { label: 'BeStar Case (Metrics)', view: 'portfolio', caseId: 'bestar' },
  ],
  WidgetGrid: [
    { label: 'TikTok Case (Header Grid)', view: 'portfolio', caseId: 'tiktok' },
    { label: 'GTN9 Case (Header Grid)', view: 'portfolio', caseId: 'gtn9' },
  ],
  CaseShell: [
    { label: 'TikTok Case', view: 'portfolio', caseId: 'tiktok' },
    { label: 'BeStar Case', view: 'portfolio', caseId: 'bestar' },
  ],
};

function mapFileToJump(relFile, componentName) {
  if (relFile.endsWith('FireflyCaseStudy.tsx')) {
    return [{ label: 'Firefly Case', view: 'portfolio', caseId: 'firefly' }];
  }
  if (relFile.endsWith('CaseStudyView.tsx')) {
    return (
      CASE_EXAMPLES_BY_COMPONENT[componentName] ?? [
        { label: 'Case Study View (TikTok)', view: 'portfolio', caseId: 'tiktok' },
      ]
    );
  }
  if (relFile.endsWith('PortfolioCatalog.tsx')) {
    return [{ label: 'Work Index', view: 'portfolio', caseId: null }];
  }
  if (relFile.endsWith('ResumePage.tsx')) {
    return [{ label: 'CV / Resume', view: 'resume', caseId: null }];
  }
  if (relFile.endsWith('AppearanceBar.tsx')) {
    return [{ label: 'Appearance Bar', view: 'portfolio', caseId: null }];
  }
  if (relFile.endsWith('App.tsx')) {
    return [{ label: 'App Shell / Hero', view: 'portfolio', caseId: null }];
  }
  if (relFile.includes('design-system/containers/')) {
    return [{ label: `Composed in ${path.basename(relFile)}`, view: 'portfolio', caseId: 'tiktok' }];
  }
  return [{ label: path.basename(relFile), view: 'portfolio', caseId: null }];
}

function walkTsx(dir) {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  return entries.flatMap((e) => {
    const full = path.join(dir, e.name);
    return e.isDirectory() ? walkTsx(full) : full.endsWith('.tsx') ? [full] : [];
  });
}

const COMPONENT_SOURCE_FILES = [
  'src/design-system/primitives/Primitives.tsx',
  'src/design-system/containers/Containers.tsx',
  'src/design-system/containers/Widgets.tsx',
  'src/design-system/containers/CaseCarriers.tsx',
];

function extractComponentContract(rootDir, componentName) {
  for (const rel of COMPONENT_SOURCE_FILES) {
    const abs = path.resolve(rootDir, rel);
    if (!fs.existsSync(abs)) continue;
    const content = fs.readFileSync(abs, 'utf8');
    const fnRe = new RegExp(`export function ${componentName}\\s*\\(\\{([\\s\\S]*?)\\}\\s*:`);
    const match = content.match(fnRe);
    if (!match) continue;
    const props = match[1]
      .split(',')
      .map((raw) => raw.trim())
      .filter((s) => s && !s.startsWith('...'))
      .map((s) => s.split('=')[0].trim().split(':')[0].trim())
      .filter(Boolean);
    return { sourceFile: rel, props };
  }
  return { sourceFile: null, props: [] };
}

export function scanComponentUsage(rootDir = process.cwd()) {
  const scanFiles = [
    path.resolve(rootDir, 'src/App.tsx'),
    ...walkTsx(path.resolve(rootDir, 'src/features')),
    ...walkTsx(path.resolve(rootDir, 'src/design-system/containers')),
  ].filter((f) => fs.existsSync(f));

  const results = COMPONENTS.map((comp) => {
    const re = new RegExp(`<${comp.name}\\b`, 'g');
    let totalCount = 0;
    const locations = [];
    const seenKeys = new Set();

    for (const file of scanFiles) {
      const rel = path.relative(rootDir, file);
      const lines = fs.readFileSync(file, 'utf8').split('\n');
      let fileMatches = 0;
      let firstLine = 0;

      lines.forEach((line, idx) => {
        const m = line.match(re);
        if (m) {
          fileMatches += m.length;
          if (!firstLine) firstLine = idx + 1;
        }
      });

      if (fileMatches > 0) {
        totalCount += fileMatches;
        const targets = mapFileToJump(rel, comp.name);
        for (const t of targets) {
          const dedupe = `${t.label}:${rel}`;
          if (seenKeys.has(dedupe)) continue;
          seenKeys.add(dedupe);
          locations.push({
            label: t.label,
            file: rel,
            line: firstLine,
            count: fileMatches,
            view: t.view,
            caseId: t.caseId,
          });
        }
      }
    }

    const contract = extractComponentContract(rootDir, comp.name);

    return {
      ...comp,
      sourceFile: contract.sourceFile,
      props: contract.props,
      totalCount,
      locations,
    };
  });

  const outPath = path.resolve(rootDir, 'src/studio/component-usage.json');
  fs.writeFileSync(outPath, `${JSON.stringify(results, null, 2)}\n`, 'utf8');
  return results;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const res = scanComponentUsage(process.cwd());
  const used = res.filter((r) => r.totalCount > 0).length;
  console.log(`Scanned ${res.length} components (${used} active in app, ${res.length - used} unused).`);
}
