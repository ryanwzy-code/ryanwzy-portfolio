/**
 * CANONICAL CONTENT TAXONOMY & METADATA GRAMMAR
 * Single source of truth for navigation, Work categories, Thinking types,
 * Collections, Playground categories, status tokens, and date/metadata formatters.
 * Never hardcode competing category variants inside page components.
 */

import type { AppLang } from '../design-system/motion/MotionContext';

export type WorkCategoryId = 'product' | 'motion' | 'creative-tech' | 'brand';
export type ThinkingTypeId = 'essays' | 'notes' | 'logs';
export type CollectionCategoryId = 'places' | 'objects' | 'culture' | 'visuals' | 'experiences';
export type PlaygroundCategoryId = 'experiments' | 'tools' | 'systems';
export type StatusId = 'live' | 'in-progress' | 'experimental' | 'archived' | 'planned';

export interface BilingualLabel {
  id: string;
  en: string;
  zh: string;
  descriptionEn?: string;
  descriptionZh?: string;
}

export const WORK_CATEGORIES: Record<WorkCategoryId, BilingualLabel> = {
  product: {
    id: 'product',
    en: 'PRODUCT',
    zh: '产品体验',
    descriptionEn: 'Product experience, interface interaction, UX motion, and digital services.',
    descriptionZh: '产品体验、交互系统、UX 动效与数字服务。',
  },
  motion: {
    id: 'motion',
    en: 'MOTION',
    zh: '动态设计',
    descriptionEn: 'Motion design, campaigns, visual storytelling, video systems, and 2D / 3D animation.',
    descriptionZh: '品牌与营销动态、视觉叙事、视频模板系统及 2D / 3D 动画。',
  },
  'creative-tech': {
    id: 'creative-tech',
    en: 'CREATIVE TECH',
    zh: '创意技术',
    descriptionEn: 'Independent software utilities, native plugins, creative coding, and 3D / real-time R&D.',
    descriptionZh: '独立软件工具、原生插件脚本、创意编程与 3D / 实时视觉实验。',
  },
  brand: {
    id: 'brand',
    en: 'BRAND',
    zh: '品牌视觉',
    descriptionEn: 'Visual identity, brand systems, logo motion, and identity launch films.',
    descriptionZh: '视觉识别系统、Logo 动态演绎与品牌发布短片。',
  },
};

export const WORK_CATEGORY_ORDER: WorkCategoryId[] = [
  'product',
  'motion',
  'creative-tech',
  'brand',
];

export const THINKING_TYPES: Record<ThinkingTypeId, BilingualLabel> = {
  essays: {
    id: 'essays',
    en: 'ESSAYS',
    zh: '文章',
    descriptionEn: 'Long-form writing and deeper arguments on design, technology, and life.',
    descriptionZh: '关于设计、技术、创造力与生活的长篇思考。',
  },
  notes: {
    id: 'notes',
    en: 'NOTES',
    zh: '随记',
    descriptionEn: 'Short observations, ideas, and references worth keeping.',
    descriptionZh: '短篇观察、灵感片段与值得留存的想法。',
  },
  logs: {
    id: 'logs',
    en: 'LOGS',
    zh: '日志',
    descriptionEn: 'Working progress updates from ongoing software, motion, and creative tech experiments.',
    descriptionZh: '持续推进中的工具开发、动态与创意技术实验进度记录。',
  },
};

export const THINKING_TYPE_ORDER: ThinkingTypeId[] = ['essays', 'notes', 'logs'];

export const COLLECTION_CATEGORIES: Record<CollectionCategoryId, BilingualLabel> = {
  places: {
    id: 'places',
    en: 'PLACES',
    zh: '空间与城市',
    descriptionEn: 'Cities, architecture, spaces, and exhibitions.',
    descriptionZh: '城市、建筑、空间与展览。',
  },
  objects: {
    id: 'objects',
    en: 'OBJECTS',
    zh: '器物与产品',
    descriptionEn: 'Products, tools, hardware, and everyday design artifacts.',
    descriptionZh: '产品、工具、硬件与日常设计物件。',
  },
  culture: {
    id: 'culture',
    en: 'CULTURE',
    zh: '文化与作品',
    descriptionEn: 'Films, music, books, and cultural references worth returning to.',
    descriptionZh: '电影、音乐、书籍与值得反复回看的文化切片。',
  },
  visuals: {
    id: 'visuals',
    en: 'VISUALS',
    zh: '视觉参考',
    descriptionEn: 'Photography, graphic studies, and kinetic references.',
    descriptionZh: '摄影、图形与视觉灵感收藏。',
  },
  experiences: {
    id: 'experiences',
    en: 'EXPERIENCES',
    zh: '体验与旅程',
    descriptionEn: 'Movement, travel, and moments beyond the screen.',
    descriptionZh: '运动、旅行与屏幕之外的真实体验。',
  },
};

export const COLLECTION_CATEGORY_ORDER: CollectionCategoryId[] = [
  'places',
  'objects',
  'culture',
  'visuals',
  'experiences',
];

export const PLAYGROUND_CATEGORIES: Record<PlaygroundCategoryId, BilingualLabel> = {
  experiments: {
    id: 'experiments',
    en: 'EXPERIMENTS',
    zh: '交互实验',
    descriptionEn: 'Interactive studies, procedural geometry, motion curves, and prototypes.',
    descriptionZh: '实时几何、动效物理、视觉原型与交互探索。',
  },
  tools: {
    id: 'tools',
    en: 'TOOLS',
    zh: '工具与软件',
    descriptionEn: 'Independent macOS software, native After Effects C++ plugins, and rigging scripts.',
    descriptionZh: '独立 macOS 桌面软件、原生 After Effects C++ 插件与参数化脚本。',
  },
  systems: {
    id: 'systems',
    en: 'SYSTEMS',
    zh: '设计系统',
    descriptionEn: 'Token architectures, component libraries, and multi-axis visual systems.',
    descriptionZh: '三层语义 Token 架构、组件规范与多轴视觉系统实验。',
  },
};

export const PLAYGROUND_CATEGORY_ORDER: PlaygroundCategoryId[] = [
  'experiments',
  'tools',
  'systems',
];

export const STATUS_LABELS: Record<
  StatusId,
  { en: string; zh: string; emphasis: 'success' | 'info' | 'warning' | 'neutral' }
> = {
  live: { en: 'LIVE', zh: '已发布', emphasis: 'success' },
  'in-progress': { en: 'IN PROGRESS', zh: '开发中', emphasis: 'info' },
  experimental: { en: 'EXPERIMENTAL', zh: '实验性', emphasis: 'warning' },
  archived: { en: 'ARCHIVED', zh: '已归档', emphasis: 'neutral' },
  planned: { en: 'PLANNED', zh: '筹备中', emphasis: 'neutral' },
};

/**
 * Canonical project metadata mapping — guarantees consistent title, category,
 * standardized year grammar (2025 / 2023—2024 / 2026—NOW / ONGOING), and brand ID.
 */
export interface CanonicalProjectMeta {
  id: string;
  title: string;
  category: WorkCategoryId;
  year: string;
  brandId: string;
  featured?: boolean;
  secondaryRole?: { en: string; zh: string };
  summaryEn: string;
  summaryZh: string;
}

export const CANONICAL_PROJECTS: Record<string, CanonicalProjectMeta> = {
  firefly: {
    id: 'firefly',
    title: 'Firefly / NIO',
    category: 'product',
    year: '2025',
    brandId: 'nio',
    featured: true,
    secondaryRole: { en: 'INTERACTION · 3D', zh: '交互动效 · 3D' },
    summaryEn: 'Multi-stage product interactions, Lumo emotional feedback, and Blender-to-Unity 3D vehicle presentation inside the Firefly app.',
    summaryZh: '萤火虫 App 多阶段交互体验、Lumo 情感化反馈与 Blender → Unity 3D 车型视觉表现。',
  },
  tiktok: {
    id: 'tiktok',
    title: 'TikTok Overseas Operations',
    category: 'motion',
    year: '2023—2024',
    brandId: 'tiktok',
    featured: true,
    secondaryRole: { en: 'MOTION SYSTEM', zh: '动态系统' },
    summaryEn: 'Global brand reels, campaign promos, product interaction prototypes, and modular internal video templates for TikTok Overseas Operations.',
    summaryZh: '覆盖 TikTok 海外运营品牌包装、营销短片、产品交互原型与内部模块化视频模板。',
  },
  formatto: {
    id: 'formatto',
    title: 'Formatto',
    category: 'creative-tech',
    year: '2026—NOW',
    brandId: 'formatto',
    featured: true,
    secondaryRole: { en: 'MACOS UTILITY', zh: 'MACOS 软件' },
    summaryEn: 'A small native macOS utility for converting, cropping, and reviewing APNG, WebP, GIF, and MP4 assets frame by frame.',
    summaryZh: '一款面向动效与产品创作者的原生 macOS 媒体转换、裁切与逐帧审片工具。',
  },
  'ant-fortune': {
    id: 'ant-fortune',
    title: 'Ant Fortune',
    category: 'product',
    year: '2023',
    brandId: 'ant-fortune',
    summaryEn: 'Product onboarding motion and interface micro-interactions for Ant Fortune financial services.',
    summaryZh: '蚂蚁财富产品引导动效与界面微交互设计。',
  },
  pixcake: {
    id: 'pixcake',
    title: 'PixCake Rebrand Launch',
    category: 'motion',
    year: '2026',
    brandId: 'pixcake',
    summaryEn: 'Brand refresh launch film highlighting an updated icon system, AI retouching workspace, and lightweight toolbox.',
    summaryZh: '像素蛋糕品牌焕新发布短片，串联全新图标系统、AI 调色界面与轻量化工具箱。',
  },
  'dora-ai': {
    id: 'dora-ai',
    title: 'Dora AI Beta',
    category: 'product',
    year: '2023',
    brandId: 'dora-ai',
    summaryEn: 'Product launch motion visualizing prompt-to-3D interactive web generation workflows.',
    summaryZh: 'Dora AI Beta 产品发布影片，诠释从提示词到 3D 交互网页的生成体验。',
  },
  gtn9: {
    id: 'gtn9',
    title: 'GTN9',
    category: 'brand',
    year: '2022',
    brandId: 'gtn9',
    summaryEn: 'Kinetic brand identity film combining 2D editorial typography with 3D spatial transitions.',
    summaryZh: '融合 2D 排版动态与 3D 空间转场的品牌重塑发布短片。',
  },
  masoomake: {
    id: 'masoomake',
    title: 'MASOOMAKE',
    category: 'brand',
    year: '2022',
    brandId: 'masoomake',
    summaryEn: 'Brand launch visual storytelling and 3D product motion for contemporary cosmetics identity.',
    summaryZh: '围绕现代美妆品牌调性打造的 2D/3D 品牌发布动态视觉。',
  },
  flipos: {
    id: 'flipos',
    title: 'Flipos',
    category: 'brand',
    year: '2022',
    brandId: 'flipos',
    summaryEn: 'Brand identity motion system and product UI showcase animations.',
    summaryZh: 'Flipos 品牌动态识别系统与产品界面展示动画。',
  },
  bestar: {
    id: 'bestar',
    title: 'BeStar',
    category: 'brand',
    year: '2022—2023',
    brandId: 'bestar',
    summaryEn: 'Logo motion and frame-by-frame cel animation language for brand campaigns.',
    summaryZh: '结合 Logo 演绎与逐帧手绘动效的品牌传播动态语言。',
  },
  jollying: {
    id: 'jollying',
    title: 'Jollying',
    category: 'motion',
    year: '2021',
    brandId: 'jollying',
    summaryEn: 'Product feature motion series demonstrating modular foldable luggage mechanics.',
    summaryZh: '聚焦折叠箱体结构与产品卖点的系列化动态演示。',
  },
  ca22: {
    id: 'ca22',
    title: 'Cthulhu Armageddon',
    category: 'motion',
    year: '2022',
    brandId: 'ca22',
    summaryEn: 'Event trailer and campaign cel motion graphics.',
    summaryZh: '活动预告片与逐帧动态视觉传播。',
  },
  'playground-3d': {
    id: 'playground-3d',
    title: 'Playground 3D',
    category: 'creative-tech',
    year: 'ONGOING',
    brandId: 'playground-3d',
    summaryEn: 'Ongoing 3D look-development, procedural simulations, and real-time shading experiments.',
    summaryZh: '持续更新的 3D 视觉表现、程序化模拟与材质光影实验集合。',
  },
  'repo-proposals': {
    id: 'repo-proposals',
    title: 'Creative Repo',
    category: 'brand',
    year: '2021—2024',
    brandId: 'repo-proposals',
    summaryEn: 'Selected motion proposals, pitch frames, and kinetic poster explorations.',
    summaryZh: '精选商业动态提案、风格帧与动态海报视觉归档。',
  },
};

export function getCategoryLabel(id: WorkCategoryId, lang: AppLang): string {
  return lang === 'zh' ? WORK_CATEGORIES[id].zh : WORK_CATEGORIES[id].en;
}

export function formatProjectMeta(category: WorkCategoryId, year: string, lang: AppLang): string {
  return `${getCategoryLabel(category, lang)} · ${year}`;
}

export function formatCompanyMeta(company: string, role: string, period: string): string {
  return `${company} · ${role} · ${period}`;
}

export function formatArticleMeta(category: string, date: string, readingTime?: string): string {
  return readingTime ? `${category} · ${date} · ${readingTime}` : `${category} · ${date}`;
}

export function formatLogMeta(project: string, status: string, period: string): string {
  return `${project} · ${status} · ${period}`;
}
