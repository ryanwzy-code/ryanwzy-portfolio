import rawSiteMarkdown from './site.md?raw';
import type { AppLang } from '../design-system/motion/MotionContext';

export interface SiteProfile {
  name: string;
  role: string;
  location: string;
  email: string;
  instagram: string;
  linkedin: string;
  wechat: string;
  headline: string;
  subhead: string;
}

function parseSingleSite(md: string): SiteProfile {
  const fields: Record<string, string> = {};
  const sections: Record<string, string[]> = {};
  let currentSection: string | null = null;

  for (const rawLine of md.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('# ') || line.startsWith('>') || line.startsWith('<!--')) continue;

    if (line.startsWith('## ')) {
      currentSection = line.slice(3).trim().toLowerCase();
      sections[currentSection] = [];
      continue;
    }

    if (!currentSection && line.startsWith('- ')) {
      const idx = line.indexOf(':');
      if (idx !== -1) {
        fields[line.slice(2, idx).trim()] = line.slice(idx + 1).trim();
      }
      continue;
    }

    if (currentSection) {
      sections[currentSection].push(line);
    }
  }

  return {
    name: fields.name ?? 'Ziyuan Wang (Ryan)',
    role: fields.role ?? 'Motion Designer & Design Engineer',
    location: fields.location ?? '',
    email: fields.email ?? '',
    instagram: fields.instagram ?? '',
    linkedin: fields.linkedin ?? '',
    wechat: fields.wechat ?? '',
    headline: (sections.headline ?? []).join(' '),
    subhead: (sections.subhead ?? []).join(' '),
  };
}

function parseBilingualSite(md: string): Record<AppLang, SiteProfile> {
  const enMarker = '<!-- lang:en -->';
  const zhMarker = '<!-- lang:zh -->';
  const enStart = md.indexOf(enMarker);
  const zhStart = md.indexOf(zhMarker);

  const enSlice =
    enStart !== -1 && zhStart !== -1 ? md.slice(enStart + enMarker.length, zhStart) : md;
  const zhSlice = zhStart !== -1 ? md.slice(zhStart + zhMarker.length) : md;

  return {
    en: parseSingleSite(enSlice),
    zh: parseSingleSite(zhSlice),
  };
}

const PROFILES = parseBilingualSite(rawSiteMarkdown);

export function getSiteProfile(lang: AppLang): SiteProfile {
  return PROFILES[lang];
}

export const PROFILE = PROFILES.en;

export const TOKEN_LAYERS = [
  {
    layer: 'Layer 1 · Raw Values',
    file: 'tokens/raw.css',
    description: '12 curated neutral steps, kinetic lime accent scale, 4px spacing grid, raw Bezier curves.',
    examples: ['--raw-neutral-950', '--raw-lime-400', '--raw-ease-breath'],
  },
  {
    layer: 'Layer 2 · Semantic Purpose',
    file: 'tokens/semantic.css',
    description: 'Named strictly by job, never by number. Dark/Light & project reskins only swap this layer.',
    examples: ['--surface-page', '--text-primary', '--action-primary'],
  },
  {
    layer: 'Layer 3 · Component Shared',
    file: 'tokens/components.css',
    description: 'Shared structural rules: One-Edge Card, 44px Hit-Area, Tag Tokens, Typography Variants, and Layout Rhythm.',
    examples: ['--card-edge', '--tag-bg', '--type-display-size'],
  },
];
