export type StyleId = 'editorial' | 'tactile' | 'chamfer';

export interface StyleDefinition {
  id: StyleId;
  name: string;
  labelZh: string;
  tagline: string;
  taglineZh: string;
}

export const STYLE_REGISTRY: Record<StyleId, StyleDefinition> = {
  editorial: {
    id: 'editorial',
    name: 'Editorial',
    labelZh: '暗房极简',
    tagline: 'Flat darkroom surfaces · 1px crisp edges · zero shadows',
    taglineZh: '扁平暗房平面 · 1px 锐利边界 · 零阴影克制感',
  },
  tactile: {
    id: 'tactile',
    name: 'Tactile',
    labelZh: '微光立体',
    tagline: 'Layered elevation shadows · 1px glass rim · physical hover/press lift',
    taglineZh: '多层柔和阴影 · 顶部 1px 玻璃高光 · 按压物理反馈',
  },
  chamfer: {
    id: 'chamfer',
    name: 'Chamfer',
    labelZh: '倒角工业',
    tagline: '4-corner cuts · size + roundness levers · perimeter HUD stroke',
    taglineZh: '四角倒角 · size / roundness 可调 · 整圈 HUD 描边含斜切边',
  },
};

export const STYLE_IDS: StyleId[] = ['editorial', 'tactile', 'chamfer'];

export interface ZIndexLevel {
  token: string;
  value: number;
  role: string;
}

export const Z_INDEX_LADDER: ZIndexLevel[] = [
  { token: '--z-base', value: 0, role: 'Default document flow' },
  { token: '--z-local', value: 2, role: 'In-stage HUD & device overlays' },
  { token: '--z-sticky', value: 20, role: 'Sticky headers & index rails' },
  { token: '--z-popover', value: 40, role: 'Toasts & usage popovers' },
  { token: '--z-dock', value: 50, role: 'Floating Appearance dock' },
  { token: '--z-menu', value: 60, role: 'Drop-up spectrum & style menus' },
  { token: '--z-modal', value: 120, role: 'Shared-element Lightbox modal' },
  { token: '--z-debug', value: 99999, role: 'Dev layout debug inspector' },
];
