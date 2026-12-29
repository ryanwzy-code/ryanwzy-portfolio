import type { TagTone } from '../design-system/primitives/Primitives';
import type { AppLang } from '../design-system/motion/MotionContext';
import rawProjectsMarkdown from './projects.md?raw';

export type PillarId = 'motion' | 'code-tools' | 'lab';
export type CodeSubgroup = 'ae-tools' | 'standalone-apps';
export type MotionFilterTag = '2D' | '3D' | 'Branding' | 'Product' | 'Event' | 'Cel';

export interface CatalogTag {
  label: string;
  tone?: TagTone;
}

export interface CatalogItem {
  id: string;
  pillar: PillarId;
  codeSubgroup?: CodeSubgroup;
  title: string;
  year: string;
  category: string;
  summary: string;
  tags: CatalogTag[];
  filterTags?: MotionFilterTag[];
  href?: string;
  docHref?: string;
  anchor?: string;
  external?: boolean;
}

export const MOTION_FILTER_TAGS: MotionFilterTag[] = [
  '2D',
  '3D',
  'Branding',
  'Product',
  'Event',
  'Cel',
];

const ALLOWED_TAGS = new Set<string>([
  '2D',
  '3D',
  'Branding',
  'Product',
  'Event',
  'Cel',
  'AE Plugin',
  'AE Script',
  'macOS App',
  'Optical FX',
  'Deformation',
  'Visual FX',
  'Grid System',
  'Rigging',
  'Media Utility',
  'Automation',
]);

export const PORTFOLIO_PILLARS_BY_LANG: Record<
  AppLang,
  { id: PillarId; label: string; description: string }[]
> = {
  en: [
    {
      id: 'motion',
      label: 'Motion Design',
      description: 'Commercial branding, product interactions, campaign trailers, and cel animation.',
    },
    {
      id: 'code-tools',
      label: 'Code & Tools',
      description: 'Self-built After Effects plugins, scripts, and native macOS workflow apps.',
    },
    {
      id: 'lab',
      label: 'Lab & Experiments',
      description: '3D visual experiments and unpublished brand motion explorations.',
    },
  ],
  zh: [
    {
      id: 'motion',
      label: '动态设计',
      description: '商业品牌发布、产品交互动效、活动宣发与手绘逐帧视觉。',
    },
    {
      id: 'code-tools',
      label: '代码与工具',
      description: '自研 After Effects 插件脚本与独立 macOS 效率工作流应用。',
    },
    {
      id: 'lab',
      label: '实验与探索',
      description: '三维视觉实验与未上线品牌动态提案。',
    },
  ],
};

export const CODE_SUBGROUPS_BY_LANG: Record<
  AppLang,
  { id: CodeSubgroup; title: string; subtitle: string }[]
> = {
  en: [
    {
      id: 'ae-tools',
      title: 'AE Tools',
      subtitle: 'Effect plugins, procedural templates, and rigging scripts for After Effects',
    },
    {
      id: 'standalone-apps',
      title: 'Standalone Apps',
      subtitle: 'Native macOS productivity and workflow utilities',
    },
  ],
  zh: [
    {
      id: 'ae-tools',
      title: 'AE 工具集',
      subtitle: 'After Effects 特效插件、模块化网格与参数化绑定脚本',
    },
    {
      id: 'standalone-apps',
      title: '独立效率应用',
      subtitle: '原生 macOS 媒体转换与工作流配置工具',
    },
  ],
};

function parseTagToken(raw: string): CatalogTag {
  const m = raw.trim().match(/^(.+?)\((default|subtle|emphasis)\)$/);
  if (m) {
    return { label: m[1].trim(), tone: m[2] as TagTone };
  }
  // Backward-compatible strip of legacy color tones so cards stay neutral-hierarchy
  const stripped = raw.trim().replace(/\((accent|info|warn|neutral)\)$/, '').trim();
  return { label: stripped };
}

function parseSingleCatalog(md: string): CatalogItem[] {
  const items: CatalogItem[] = [];
  const blocks = md.split(/^##\s+/m).slice(1);

  for (const block of blocks) {
    const lines = block.split(/\r?\n/);
    const id = lines[0].trim();
    if (!id) continue;

    const meta: Record<string, string> = {};
    const bodyLines: string[] = [];

    for (const rawLine of lines.slice(1)) {
      const line = rawLine.trim();
      if (!line || line.startsWith('<!--')) continue;
      if (line.startsWith('- ') && bodyLines.length === 0) {
        const colonIdx = line.indexOf(':');
        if (colonIdx !== -1) {
          meta[line.slice(2, colonIdx).trim()] = line.slice(colonIdx + 1).trim();
          continue;
        }
      }
      bodyLines.push(line);
    }

    const tags = (meta.tags ?? '')
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean)
      .map(parseTagToken)
      .filter((t) => ALLOWED_TAGS.has(t.label));

    const filterTags = meta.filterTags
      ? (meta.filterTags
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean) as MotionFilterTag[])
      : undefined;

    const href = meta.href || undefined;
    const docHref = meta.docHref || undefined;
    items.push({
      id,
      pillar: (meta.pillar as PillarId) || 'motion',
      codeSubgroup: (meta.codeSubgroup as CodeSubgroup) || undefined,
      title: meta.title || id,
      year: meta.year || '',
      category: meta.category || '',
      summary: bodyLines.join(' '),
      tags,
      filterTags,
      href,
      docHref,
      anchor: meta.anchor || undefined,
      external: href ? href.startsWith('http') : undefined,
    });
  }

  return items;
}

function parseBilingualCatalog(md: string): Record<AppLang, CatalogItem[]> {
  const enMarker = '<!-- lang:en -->';
  const zhMarker = '<!-- lang:zh -->';
  const enStart = md.indexOf(enMarker);
  const zhStart = md.indexOf(zhMarker);

  const enSlice =
    enStart !== -1 && zhStart !== -1 ? md.slice(enStart + enMarker.length, zhStart) : md;
  const zhSlice = zhStart !== -1 ? md.slice(zhStart + zhMarker.length) : md;

  return {
    en: parseSingleCatalog(enSlice),
    zh: parseSingleCatalog(zhSlice),
  };
}

const CATALOG_BY_LANG = parseBilingualCatalog(rawProjectsMarkdown);

export function getCatalogItems(lang: AppLang): CatalogItem[] {
  return CATALOG_BY_LANG[lang];
}
