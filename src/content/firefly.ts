import rawFireflyMarkdown from './firefly.md?raw';

export type FireflyCategoryId = 'car-control' | 'milestones' | 'lumo-journey';
export type StageBorderStyle = 'none' | 'subtle' | 'strong' | 'accent';
export type StageFit = 'cover' | 'contain';

export interface SceneStageConfig {
  width: number;
  height: number;
  radius: number;
  scale: number;
  offsetX: number;
  offsetY: number;
  fit: StageFit;
  borderStyle: StageBorderStyle;
  borderWidth: number;
  showStatusBar: boolean;
  showHomeBar: boolean;
  customTitle?: string;
  customNote?: string;
}

export interface FireflyStageStore {
  unifiedWidth: number;
  scenes: Record<string, Partial<SceneStageConfig>>;
}

export interface FireflyScene {
  id: string;
  category: FireflyCategoryId;
  title: string;
  subtitle: string;
  tag: string;
  mediaSrc: string;
  mediaType: 'gif' | 'mp4';
  motionNote: string;
}

export const DEFAULT_SCENE_STAGE: SceneStageConfig = {
  width: 320,
  height: 660,
  radius: 38,
  scale: 1.0,
  offsetX: 0,
  offsetY: 0,
  fit: 'cover',
  borderStyle: 'subtle',
  borderWidth: 1,
  showStatusBar: false,
  showHomeBar: false,
};

function parseFireflyMarkdown(md: string) {
  const parts = md.split(/^##\s+/m);
  const headerLines = parts[0].split(/\r?\n/);
  const headerMeta: Record<string, string> = {};

  for (const rawLine of headerLines) {
    const line = rawLine.trim();
    if (line.startsWith('- ')) {
      const idx = line.indexOf(':');
      if (idx !== -1) {
        headerMeta[line.slice(2, idx).trim()] = line.slice(idx + 1).trim();
      }
    }
  }

  const scenes: FireflyScene[] = [];
  for (const block of parts.slice(1)) {
    const lines = block.split(/\r?\n/);
    const id = lines[0].trim();
    if (!id) continue;

    const meta: Record<string, string> = {};
    const bodyLines: string[] = [];

    for (const rawLine of lines.slice(1)) {
      const line = rawLine.trim();
      if (!line) continue;
      if (line.startsWith('- ') && bodyLines.length === 0) {
        const idx = line.indexOf(':');
        if (idx !== -1) {
          meta[line.slice(2, idx).trim()] = line.slice(idx + 1).trim();
          continue;
        }
      }
      bodyLines.push(line);
    }

    scenes.push({
      id,
      category: (meta.category as FireflyCategoryId) || 'lumo-journey',
      title: meta.title || id,
      subtitle: meta.subtitle || '',
      tag: meta.tag || '',
      mediaSrc: meta.mediaSrc || '',
      mediaType: meta.mediaType === 'mp4' ? 'mp4' : 'gif',
      motionNote: bodyLines.join(' '),
    });
  }

  return {
    meta: {
      brand: headerMeta.brand ?? 'firefly 萤火虫 · NIO',
      title: headerMeta.title ?? 'firefly App 全场景交互动效升级',
      role: headerMeta.role ?? 'Product Motion Designer',
      year: headerMeta.year ?? '2025',
      logoSrc: headerMeta.logoSrc ?? '/assets/firefly/img_01_Firefly_LOGO_GLOW-RGB.png',
      summary: headerMeta.summary ?? '',
    },
    scenes,
  };
}

const parsed = parseFireflyMarkdown(rawFireflyMarkdown);

export const FIREFLY_CASE_META = parsed.meta;
export const FIREFLY_SCENES: FireflyScene[] = parsed.scenes;

const countByCat = (cat: FireflyCategoryId) =>
  FIREFLY_SCENES.filter((s) => s.category === cat).length;

export const FIREFLY_CATEGORIES: { id: FireflyCategoryId; label: string; description: string }[] = [
  {
    id: 'car-control',
    label: `车控模式 (${countByCat('car-control')})`,
    description: '针对离车不下电、洗车模式、守卫模式等特殊车控场景，Lumo 呈现循环状态演绎。',
  },
  {
    id: 'milestones',
    label: `多端仪式感 (${countByCat('milestones')})`,
    description: '预约试驾成功与确认大定订单的 Web / Mobile 双端情感化仪式感动效。',
  },
  {
    id: 'lumo-journey',
    label: `Lumo 购车旅程 (${countByCat('lumo-journey')})`,
    description: '全量 Lumo 购车页交互状态，演绎从“粉丝态”到“爱车激活”的完整旅程。',
  },
];
