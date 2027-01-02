import rawSiteMarkdown from './site.md?raw';
import type { AppLang } from '../design-system/motion/MotionContext';

export interface SiteProfile {
  name: string;
  role: string;
  location: string;
  currentRole: string;
  email: string;
  github: string;
  instagram: string;
  linkedin: string;
  wechat: string;
  headline: string;
  subhead: string;
  secondary: string;
  aboutParagraphs: string[];
}

export interface ExplorationPillar {
  index: string;
  title: string;
  description: string;
}

export const EXPLORATION_PILLARS: Record<AppLang, ExplorationPillar[]> = {
  en: [
    {
      index: '01',
      title: 'Product Experience',
      description:
        'Shaping end-to-end digital interactions where motion clarifies state, hierarchy, and emotional feedback across apps and vehicle interfaces.',
    },
    {
      index: '02',
      title: 'Motion & Visual Systems',
      description:
        'Building coherent 2D/3D motion languages, launch films, and modular templates that scale across global brand and marketing touchpoints.',
    },
    {
      index: '03',
      title: 'Creative Technology',
      description:
        'Bridging visual craft with code — from Blender-to-Unity 3D look-dev and real-time web prototypes to parametric After Effects rigging.',
    },
    {
      index: '04',
      title: 'AI & Independent Tools',
      description:
        'Using AI-assisted coding workflows to turn studio friction into small, focused software utilities and native plugins.',
    },
  ],
  zh: [
    {
      index: '01',
      title: '产品体验与交互',
      description:
        '在移动应用与车端交互中，通过动效与微交互厘清状态反馈、信息层级与情感化体验。',
    },
    {
      index: '02',
      title: '动态与视觉系统',
      description:
        '构建兼顾审美与复用性的 2D/3D 品牌动态语言、发布短片与模块化视频模板系统。',
    },
    {
      index: '03',
      title: '创意技术',
      description:
        '连接视觉审美与工程实现——从 Blender 到 Unity 的 3D 表现还原，到 Web 实时交互原型与参数化 AE 脚本。',
    },
    {
      index: '04',
      title: 'AI 与独立小工具',
      description:
        '借助 AI 辅助编程工作流，将创作流程中的真实痛点转化为克制、顺手的桌面工具与原生插件。',
    },
  ],
};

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
    name: fields.name ?? 'Ryan Wang',
    role: fields.role ?? 'Creative Technologist & Designer',
    location: fields.location ?? '',
    currentRole: fields.currentRole ?? '',
    email: fields.email ?? '',
    github: fields.github ?? '',
    instagram: fields.instagram ?? '',
    linkedin: fields.linkedin ?? '',
    wechat: fields.wechat ?? '',
    headline: (sections.headline ?? []).join(' '),
    subhead: (sections.subhead ?? []).join(' '),
    secondary: (sections.secondary ?? []).join(' '),
    aboutParagraphs: sections.about ?? [],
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
    description: '12 curated neutral steps, status palette, 4px spacing grid, optics, and raw Bezier curves.',
    examples: ['--raw-neutral-950', '--raw-emerald-400', '--raw-ease-breath'],
  },
  {
    layer: 'Layer 2 · Semantic Purpose',
    file: 'tokens/semantic.css',
    description: 'Named strictly by job, never by number. Dark/Light, 9 themes, and 3 material axes compose here.',
    examples: ['--surface-page', '--action-primary', '--action-accent-text'],
  },
  {
    layer: 'Layer 3 · Component Shared',
    file: 'tokens/components.css',
    description: 'Shared structural rules: One-Edge Card, 44px Hit-Area, Tag & Control Tokens, Typography & Layout Rhythm.',
    examples: ['--card-edge', '--tag-bg', '--type-display-size'],
  },
];
