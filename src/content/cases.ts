import type { AppLang } from '../design-system/motion/MotionContext';
import type { ThemeId } from '../design-system/themes/registry';
import notionCmsRaw from './notion-cms.json';

export interface NotionCmsItem {
  caseId: string;
  role:
    | 'Cover'
    | 'Preview Video'
    | 'Hero Reel'
    | 'Chapter Clip'
    | 'Compare Left'
    | 'Compare Right'
    | 'Gallery Item';
  section: string;
  sectionTitleEn: string;
  sectionTitleZh: string;
  title: string;
  titleZh?: string;
  src: string;
  type: 'video' | 'image';
  order: number;
  enabled: boolean;
  note?: string;
  noteZh?: string;
}

export interface NotionCmsManifest {
  source: {
    guideUrl: string;
    databaseUrl: string;
    dataSourceUrl: string;
    syncedAt: string;
  };
  items: NotionCmsItem[];
}

export const NOTION_CMS = notionCmsRaw as NotionCmsManifest;

export interface CaseAsset {
  src: string;
  type: 'video' | 'image';
  label: string;
  caption?: string;
}

export interface CaseChapter {
  id: string;
  title: string;
  description: string;
  assets: CaseAsset[];
}

export interface CaseComparison {
  title: string;
  leftLabel: string;
  rightLabel: string;
  left: CaseAsset;
  right: CaseAsset;
}

/** Unified bilingual credit row — Role — Name [· Scope] (terminology locked EN/ZH). */
export interface CaseCredit {
  roleEn: string;
  roleZh: string;
  name: string;
  /** Optional duty / scope clarification (required for multi-person collabs). */
  scopeEn?: string;
  scopeZh?: string;
}

export interface CaseStudyData {
  id: string;
  theme: ThemeId;
  year: string;
  title: string;
  eyebrow: string;
  summary: string;
  /** Structured credits; omit for solo / employment-owned work. */
  credits?: CaseCredit[];
  tools?: string;
  logoSrc?: string;
  externalLink?: { label: string; href: string };
  stats: Array<{ eyebrow: string; value: string; meta: string }>;
  heroReel?: { title: string; src: string; durationLabel: string };
  chapters?: CaseChapter[];
  comparisons?: CaseComparison[];
  gallery?: {
    title: string;
    description: string;
    columns: 2 | 3 | 4;
    aspect: '16/9' | '4/3' | '1/1' | 'auto';
    layout?: 'grid' | 'masonry';
    showCaptions?: boolean;
    items: CaseAsset[];
  };
}

/** Canonical credit role labels (keep EN/ZH terminology aligned site-wide). */
export const CREDIT_ROLES = {
  artDirector: { roleEn: 'Art Director', roleZh: '艺术指导' },
  design: { roleEn: 'Design', roleZh: '设计' },
  visualDesign: { roleEn: 'Visual Design', roleZh: '视觉设计' },
  motionDesign: { roleEn: 'Motion Design', roleZh: '动效设计' },
  script: { roleEn: 'Script', roleZh: '脚本' },
  scriptMotion: { roleEn: 'Script & Motion', roleZh: '脚本与动效' },
  illustration: { roleEn: 'Illustration', roleZh: '插画' },
  celMotion: { roleEn: 'Cel & Motion', roleZh: '逐帧与动效' },
  creativeDirection: { roleEn: 'Creative Direction', roleZh: '创意指导' },
  brandFilm: { roleEn: 'Brand Film', roleZh: '品牌影片' },
  studioProduction: { roleEn: 'Studio Production', roleZh: '制片制作' },
} as const;

export function credit(
  role: keyof typeof CREDIT_ROLES,
  name: string,
  scope?: { en: string; zh: string }
): CaseCredit {
  return {
    ...CREDIT_ROLES[role],
    name,
    ...(scope ? { scopeEn: scope.en, scopeZh: scope.zh } : {}),
  };
}

/** Template: `Role — Name` or `Role — Name · Scope` / `职责 — 姓名（分工）`. */
export function formatCredits(credits: CaseCredit[], lang: AppLang): string[] {
  return credits.map((c) => {
    if (lang === 'zh') {
      return c.scopeZh ? `${c.roleZh} — ${c.name}（${c.scopeZh}）` : `${c.roleZh} — ${c.name}`;
    }
    return c.scopeEn ? `${c.roleEn} — ${c.name} · ${c.scopeEn}` : `${c.roleEn} — ${c.name}`;
  });
}

export const CASE_STUDY_IDS = [
  'pixcake',
  'firefly',
  'tiktok',
  'ant-fortune',
  'dora-ai',
  'gtn9',
  'masoomake',
  'bestar',
  'flipos',
  'jollying',
  'ca22',
  'playground-3d',
  'repo-proposals',
] as const;

/* ============================================================================
 * Notion CMS Query Helpers (Single Source of Truth from src/content/notion-cms.json)
 * Edit titles, sections, order, or 启用 checkbox in Notion -> sync -> site updates.
 * ============================================================================ */
function getEnabledCaseItems(caseId: string): NotionCmsItem[] {
  return NOTION_CMS.items
    .filter((item) => item.caseId === caseId && item.enabled)
    .sort((a, b) => a.order - b.order);
}

function buildCasePreviews(): Record<string, { poster: string; video: string }> {
  const out: Record<string, { poster: string; video: string }> = {};
  const previewIds = new Set<string>(CASE_STUDY_IDS);
  for (const item of NOTION_CMS.items) {
    if (item.enabled && (item.role === 'Cover' || item.role === 'Preview Video')) {
      previewIds.add(item.caseId);
    }
  }
  for (const id of previewIds) {
    const rows = getEnabledCaseItems(id);
    const cover = rows.find((r) => r.role === 'Cover');
    const preview = rows.find((r) => r.role === 'Preview Video');
    out[id] = {
      poster: cover?.src ?? `/assets/previews/${id}.jpg`,
      video: preview?.src ?? `/assets/previews/${id}.mp4`,
    };
  }
  return out;
}

export const CASE_PREVIEWS: Record<string, { poster: string; video: string }> = buildCasePreviews();

function buildHeroReel(caseId: string, lang: AppLang): CaseStudyData['heroReel'] | undefined {
  const row = getEnabledCaseItems(caseId).find((r) => r.role === 'Hero Reel');
  if (!row) return undefined;
  const zh = lang === 'zh';
  return {
    title: zh && row.sectionTitleZh ? `${row.title.split('·')[0].trim()} · ${row.sectionTitleZh}` : row.title,
    src: row.src,
    durationLabel: (zh ? row.noteZh || row.note : row.note) || '16:9 · Motion',
  };
}

function buildChapters(
  caseId: string,
  lang: AppLang,
  descriptions: Record<string, { en: string; zh: string }>
): CaseChapter[] | undefined {
  const clips = getEnabledCaseItems(caseId).filter((r) => r.role === 'Chapter Clip');
  if (clips.length === 0) return undefined;
  const zh = lang === 'zh';
  const order: string[] = [];
  const grouped = new Map<string, NotionCmsItem[]>();

  for (const clip of clips) {
    const key = clip.section || 'default';
    if (!grouped.has(key)) {
      grouped.set(key, []);
      order.push(key);
    }
    grouped.get(key)!.push(clip);
  }

  return order.map((secId) => {
    const list = grouped.get(secId)!;
    const first = list[0];
    const desc = descriptions[secId];
    return {
      id: secId,
      title: zh ? first.sectionTitleZh || first.sectionTitleEn || secId : first.sectionTitleEn || secId,
      description: desc ? (zh ? desc.zh : desc.en) : '',
      assets: list.map((c) => ({
        src: c.src,
        type: c.type,
        label: c.title,
        caption: c.note || undefined,
      })),
    };
  });
}

function buildComparisons(caseId: string, lang: AppLang): CaseComparison[] | undefined {
  const rows = getEnabledCaseItems(caseId).filter(
    (r) => r.role === 'Compare Left' || r.role === 'Compare Right'
  );
  if (rows.length === 0) return undefined;
  const zh = lang === 'zh';
  const order: string[] = [];
  const grouped = new Map<string, { left?: NotionCmsItem; right?: NotionCmsItem }>();

  for (const row of rows) {
    const key = row.section || 'compare';
    if (!grouped.has(key)) {
      grouped.set(key, {});
      order.push(key);
    }
    const pair = grouped.get(key)!;
    if (row.role === 'Compare Left') pair.left = row;
    if (row.role === 'Compare Right') pair.right = row;
  }

  const out: CaseComparison[] = [];
  for (const key of order) {
    const pair = grouped.get(key)!;
    if (!pair.left || !pair.right) continue;
    out.push({
      title: zh
        ? pair.left.sectionTitleZh || pair.left.sectionTitleEn || key
        : pair.left.sectionTitleEn || key,
      leftLabel: pair.left.note || pair.left.title,
      rightLabel: pair.right.note || pair.right.title,
      left: { src: pair.left.src, type: pair.left.type, label: pair.left.title },
      right: { src: pair.right.src, type: pair.right.type, label: pair.right.title },
    });
  }
  return out.length > 0 ? out : undefined;
}

function buildGallery(
  caseId: string,
  lang: AppLang,
  opts: {
    descriptionEn: string;
    descriptionZh: string;
    columns: 2 | 3 | 4;
    aspect: '16/9' | '4/3' | '1/1' | 'auto';
    layout?: 'grid' | 'masonry';
    showCaptions?: boolean;
  }
): CaseStudyData['gallery'] | undefined {
  const items = getEnabledCaseItems(caseId).filter((r) => r.role === 'Gallery Item');
  if (items.length === 0) return undefined;
  const zh = lang === 'zh';
  const first = items[0];
  return {
    title: zh ? first.sectionTitleZh || first.sectionTitleEn : first.sectionTitleEn,
    description: zh ? opts.descriptionZh : opts.descriptionEn,
    columns: opts.columns,
    aspect: opts.aspect,
    layout: opts.layout,
    showCaptions: opts.showCaptions,
    items: items.map((i) => ({
      src: i.src,
      type: i.type,
      label: zh ? i.titleZh || i.title : i.title,
      caption: zh ? i.noteZh || i.note || undefined : i.note || undefined,
    })),
  };
}

export function getCaseStudy(id: string, lang: AppLang): CaseStudyData | null {
  const zh = lang === 'zh';

  const map: Record<string, CaseStudyData> = {
    pixcake: {
      id: 'pixcake',
      theme: 'magenta',
      year: '2026',
      eyebrow: zh ? '产品品牌发布片' : 'Product Rebrand Film',
      title: zh ? '像素蛋糕品牌升级发布片' : 'PixCake Rebrand Launch',
      summary: zh
        ? '2026 年 8–9 月参与 AI 影像产品 PixCake（像素蛋糕）品牌升级发布片；页首为完整成片，下方按画面节奏拆分本人负责的 5 段 UI 编排与功能叙事循环镜头。完整成片与 Mint、4fold Studio 协作完成。'
        : 'PixCake (像素蛋糕) rebrand launch film (Aug–Sep 2026). Full collaborative film at the top; below, five rhythmic looping cuts from Ryan’s UI choreography & feature-storytelling scenes. Co-created with Mint and 4fold Studio.',
      credits: [
        credit('motionDesign', 'Ryan', {
          en: 'UI choreography & feature storytelling scenes',
          zh: 'UI 编排与功能叙事分镜',
        }),
        credit('creativeDirection', 'Mint', {
          en: 'Brand narrative & overall creative direction',
          zh: '品牌叙事与整体创意指导',
        }),
        credit('studioProduction', '4fold Studio', {
          en: 'Launch film production & finishing',
          zh: '发布成片制片与完成片',
        }),
      ],
      tools: 'After Effects · Illustrator',
      logoSrc: '/assets/pixcake/brand/mark_bare.png',
      externalLink: { label: 'pixcakeai.com', href: 'https://www.pixcakeai.com/' },
      stats: [
        { eyebrow: zh ? '完整成片' : 'Full Film', value: '68s', meta: '2560 × 1440 master' },
        { eyebrow: zh ? '我的段落' : 'My Cuts', value: '5', meta: zh ? '节奏拆分循环镜头' : 'Rhythm-split loops' },
        { eyebrow: zh ? '职责' : 'Role', value: 'Motion', meta: zh ? 'UI 编排与功能叙事' : 'UI & feature motion' },
        { eyebrow: zh ? '合作' : 'Collab', value: '3', meta: 'Ryan · Mint · 4fold' },
      ],
      heroReel: buildHeroReel('pixcake', lang),
      gallery: buildGallery('pixcake', lang, {
        descriptionEn: 'Five rhythmic loops cut from Ryan’s authored scenes — icon system, AI color UI, portrait workspace, friendlier micro-interactions, and lightweight toolbox.',
        descriptionZh: '从本人负责段落按画面节奏拆出的 5 段循环镜头：图标体系、AI 追色界面、人像工作区、更友好微交互、更轻巧工具箱。',
        columns: 2,
        aspect: '16/9',
        layout: 'grid',
        showCaptions: true,
      }),
    },

    tiktok: {
      id: 'tiktok',
      theme: 'cyan',
      year: '2023–2024',
      eyebrow: zh ? '动态系统 · 海外运营' : 'Motion System · Operations',
      title: zh ? 'TikTok 海外运营动效体系' : 'TikTok Overseas Operations',
      summary: zh
        ? '2023 年加入 TikTok 担任资深动态设计师，主导品牌、推广、产品交互与内部视频模板四大板块，含 DevDay 2024 预告片与团队 2D 核心作品。'
        : 'Joined TikTok as a Senior Motion Designer in 2023 across four core pillars: Brand, Promotion, Product, and internal Template systems.',
      stats: [
        { eyebrow: zh ? '板块覆盖' : 'Pillars', value: '4', meta: 'Brand · Promo · Product · Template' },
        {
          eyebrow: zh ? '收录成片' : 'Motion Clips',
          value: String(getEnabledCaseItems('tiktok').filter((i) => i.role === 'Chapter Clip').length),
          meta: 'MP4 Showreel & Deliverables',
        },
        { eyebrow: zh ? '职责范围' : 'Scope', value: '2D', meta: zh ? '主导核心动效与模板' : 'Lead 2D & Templates' },
        { eyebrow: zh ? '时间' : 'Timeline', value: '23–24', meta: 'TikTok Operations' },
      ],
      chapters: buildChapters('tiktok', lang, {
        brand: {
          en: 'Motion principles and branding films across sub-brands, including the team showreel (2D lead) and DevDay 2024.',
          zh: '多子品牌动态规范、团队年度合集（主导大部分 2D 动态项目）与 DevDay 2024 官方预告片。',
        },
        promotion: {
          en: 'Promotional and educational motion pieces for global feature rollouts and campaigns.',
          zh: '面向全球用户的产品功能推广、创作者激励升级与注册活动影片。',
        },
        product: {
          en: 'PicPic onboarding sequence and First Comment surprise interaction animation.',
          zh: 'PicPic 新手引导动效与首次评论彩蛋交互动画。',
        },
        template: {
          en: 'Easy-to-use internal tutorial video templates and motion identity assets for Trust and Safety.',
          zh: '面向内部员工的横/竖屏易用视频模板，以及内部技术部门 Trust and Safety 专属动态资产。',
        },
      }),
    },

    'ant-fortune': {
      id: 'ant-fortune',
      theme: 'lime',
      year: '2023',
      eyebrow: zh ? '产品引导动效' : 'Product · Onboarding',
      title: zh ? '蚂蚁财富' : 'Ant Fortune',
      summary: zh
        ? '金融理财产品新手引导流程的节奏编排与交互动效设计。'
        : 'Product onboarding choreography and core user-flow motion design for Ant Fortune.',
      credits: [
        credit('visualDesign', 'Wangzaizai', {
          en: 'Onboarding visual system',
          zh: '新手引导视觉体系',
        }),
        credit('motionDesign', 'Ryan', {
          en: 'Flow rhythm & interaction motion',
          zh: '流程节奏与交互动效',
        }),
      ],
      tools: 'After Effects',
      stats: [
        { eyebrow: zh ? '类型' : 'Discipline', value: 'UI', meta: zh ? '新手引导动效' : 'Onboarding Motion' },
        { eyebrow: zh ? '成片' : 'Asset', value: '01', meta: 'MP4 Full Sequence' },
        { eyebrow: zh ? '角色' : 'Role', value: 'Motion', meta: 'Visual: Wangzaizai' },
        { eyebrow: zh ? '年份' : 'Year', value: '2023', meta: 'Fintech' },
      ],
      heroReel: buildHeroReel('ant-fortune', lang),
    },

    'dora-ai': {
      id: 'dora-ai',
      theme: 'lime',
      year: '2023',
      eyebrow: zh ? 'AI 产品发布片' : 'Product Launch Film',
      title: 'Dora AI Beta',
      summary: zh
        ? '为 Dora AI 公测打造的 4K 产品发布片（“Sites beyond imagination, one prompt away”），完整演绎从自然语言 Prompt 到 3D 交互网站自动生成的视觉张力与节奏。'
        : 'Official 4K beta launch film ("Sites beyond imagination, one prompt away") visualizing prompt-to-website AI generation, 3D low-poly & automotive styles, and adaptive layouts.',
      tools: 'After Effects · Cinema 4D · Illustrator',
      stats: [
        { eyebrow: zh ? '分辨率' : 'Master', value: '4K', meta: '3840 × 2160' },
        { eyebrow: zh ? '片长' : 'Duration', value: '67s', meta: zh ? '官方公测发布片' : 'Beta Launch Film' },
        { eyebrow: zh ? '维度' : 'Medium', value: '2D+3D', meta: 'UI & Brand Motion' },
        { eyebrow: zh ? '年份' : 'Year', value: '2023', meta: 'Dora AI Beta' },
      ],
      heroReel: buildHeroReel('dora-ai', lang),
    },

    gtn9: {
      id: 'gtn9',
      theme: 'vermilion',
      year: '2022',
      eyebrow: zh ? '品牌发布片 · 2D & 3D' : 'Brand Identity Film · 2D & 3D',
      title: zh ? 'GTN9 品牌升级' : 'GTN9 Rebrand',
      summary: zh
        ? '在 ReflexDesign 工作室为创意版权平台 GTN9 打造的 2023 新视觉动态原理与品牌发布影片。'
        : 'Created at ReflexDesign studio to unveil GTN9’s 2023 visual identity and core motion principles.',
      credits: [
        credit('artDirector', 'iso50', {
          en: 'Rebrand art direction',
          zh: '品牌升级艺术指导',
        }),
        credit('design', 'iso50', {
          en: 'Visual identity system',
          zh: '视觉识别体系',
        }),
        credit('scriptMotion', 'Ryan', {
          en: 'Script & motion lead',
          zh: '脚本与动效主导',
        }),
      ],
      tools: 'After Effects · Cinema 4D (Octane)',
      externalLink: { label: 'ReflexDesign Case', href: 'http://reflexdesign.cn/caseDetail.php?id=62&dhs=d02&hs=true' },
      stats: [
        { eyebrow: zh ? '维度' : 'Medium', value: '2D+3D', meta: 'AE + C4D Octane' },
        { eyebrow: zh ? '周期' : 'Timeline', value: '2 mos', meta: 'Aug–Sept 2022' },
        { eyebrow: zh ? '职责' : 'Role', value: 'Lead', meta: 'Script & Motion' },
        { eyebrow: zh ? '合作方' : 'Studio', value: 'Reflex', meta: 'ReflexDesign' },
      ],
      heroReel: buildHeroReel('gtn9', lang),
      gallery: buildGallery('gtn9', lang, {
        descriptionEn: 'Hero identity keyframe from the 2023 rebrand.',
        descriptionZh: '品牌图形动态化核心视觉规范定帧。',
        columns: 2,
        aspect: 'auto',
      }),
    },

    masoomake: {
      id: 'masoomake',
      theme: 'vermilion',
      year: '2022',
      eyebrow: zh ? '品牌发布短片 · 2D & 3D' : 'Brand Launch Film · 2D & 3D',
      title: zh ? 'MASOOMAKE 品牌发布' : 'MASOOMAKE Launch',
      summary: zh
        ? '在 ReflexDesign 工作室为女鞋品牌 MASOOMAKE 打造的年轻化 2D 与 3D 融合品牌发布影片。'
        : 'Youthful 2D & 3D brand publishing animation created at ReflexDesign studio for MASOOMAKE.',
      credits: [
        credit('design', 'JiangJiang', {
          en: 'Brand visual design',
          zh: '品牌视觉设计',
        }),
        credit('design', 'Kaka', {
          en: 'Brand visual design',
          zh: '品牌视觉设计',
        }),
        credit('script', 'Yuki', {
          en: 'Launch film script',
          zh: '发布片脚本',
        }),
        credit('motionDesign', 'Ryan', {
          en: '2D & 3D motion lead',
          zh: '2D 与 3D 动效主导',
        }),
      ],
      tools: 'After Effects · Cinema 4D (Octane)',
      externalLink: { label: 'ReflexDesign', href: 'http://reflexdesign.cn' },
      stats: [
        { eyebrow: zh ? '维度' : 'Medium', value: '2D+3D', meta: 'AE + C4D Octane' },
        { eyebrow: zh ? '周期' : 'Timeline', value: '2022', meta: 'July–Aug 2022' },
        { eyebrow: zh ? '职责' : 'Role', value: 'Motion', meta: 'Full Animation' },
        { eyebrow: zh ? '合作方' : 'Studio', value: 'Reflex', meta: 'ReflexDesign' },
      ],
      heroReel: buildHeroReel('masoomake', lang),
      gallery: buildGallery('masoomake', lang, {
        descriptionEn: 'Launch visual identity still.',
        descriptionZh: '新视觉识别发布定帧。',
        columns: 2,
        aspect: 'auto',
      }),
    },

    bestar: {
      id: 'bestar',
      theme: 'vermilion',
      year: '2022–2023',
      eyebrow: zh ? '标志与逐帧动效' : 'Logo & Cel Motion',
      title: zh ? 'BeStar 咖啡' : 'BeStar',
      summary: zh
        ? '围绕 ReflexDesign 提供的两套品牌升级方案，分别完成质感手绘 vs 极简、长版 vs 短版的双方向标志动态演绎。'
        : 'Dual-direction dynamic logo interpretations created for two rebranding proposals at ReflexDesign.',
      credits: [
        credit('artDirector', 'kaka', {
          en: 'Dual-direction rebrand direction',
          zh: '双方向品牌升级指导',
        }),
        credit('design', 'kaka', {
          en: 'Logo & identity proposals',
          zh: '标志与识别方案',
        }),
        credit('design', '77', {
          en: 'Logo & identity proposals',
          zh: '标志与识别方案',
        }),
        credit('script', 'Ryan', {
          en: 'Motion narrative for Direction A/B',
          zh: 'A/B 方案动态叙事',
        }),
        credit('script', 'kaka', {
          en: 'Motion narrative for Direction A/B',
          zh: 'A/B 方案动态叙事',
        }),
        credit('motionDesign', 'Ryan', {
          en: 'Cel & logo motion craft',
          zh: '逐帧与标志动效制作',
        }),
      ],
      tools: 'After Effects · Photoshop · Illustrator',
      stats: [
        { eyebrow: zh ? '方案方向' : 'Directions', value: '2', meta: 'Direction A & B' },
        { eyebrow: zh ? '成片版本' : 'Versions', value: '4', meta: 'Textured / Clean / Long / Short' },
        { eyebrow: zh ? '技法' : 'Craft', value: 'Cel', meta: '2D + Frame-by-frame' },
        { eyebrow: zh ? '周期' : 'Timeline', value: '22–23', meta: 'Dec 2022–Jan 2023' },
      ],
      comparisons: buildComparisons('bestar', lang),
    },

    flipos: {
      id: 'flipos',
      theme: 'lime',
      year: '2022',
      eyebrow: zh ? '品牌动态规范' : 'Brand Identity System',
      title: 'Flipos',
      summary: zh
        ? '围绕标志性斜杠与“!”核心图形，在 ReflexDesign 打造的零售软件品牌动态资产体系。'
        : 'Motion identity assets built around the signature slash and exclamation mark for retail SaaS brand Flipos.',
      credits: [
        credit('artDirector', 'KaKa', {
          en: 'Identity system direction',
          zh: '识别体系指导',
        }),
        credit('design', 'KaKa', {
          en: 'Slash & exclamation graphic system',
          zh: '斜杠与感叹号图形体系',
        }),
        credit('motionDesign', 'Ryan', {
          en: 'Brand motion assets',
          zh: '品牌动态资产',
        }),
      ],
      tools: 'After Effects · Illustrator',
      externalLink: { label: 'ReflexDesign Case', href: 'http://reflexdesign.cn/caseDetail.php?id=73&classid=0&dhs=d02&hs=' },
      stats: [
        { eyebrow: zh ? '图形核心' : 'Motif', value: '/ !', meta: zh ? '斜杠与感叹号' : 'Slash & Exclamation' },
        { eyebrow: zh ? '动态资产' : 'Assets', value: '5', meta: '1 MP4 · 2 GIFs · 2 Stills' },
        { eyebrow: zh ? '维度' : 'Medium', value: '2D', meta: 'Identity Motion' },
        { eyebrow: zh ? '年份' : 'Year', value: '2022', meta: 'Retail SaaS' },
      ],
      heroReel: buildHeroReel('flipos', lang),
      comparisons: buildComparisons('flipos', lang),
    },

    jollying: {
      id: 'jollying',
      theme: 'vermilion',
      year: '2021',
      eyebrow: zh ? '产品特性系列动效' : 'Product Feature Series',
      title: zh ? 'Jollying 箱包' : 'Jollying',
      summary: zh
        ? '为新锐箱包品牌打造的系列产品功能特性短动效，直接应用于淘宝电商详情页与品牌视觉系统。'
        : 'Short-form product feature animations tailored for Jollying’s e-commerce pages and brand rollout.',
      credits: [
        credit('design', 'TaoGraphicDesign', {
          en: 'Product feature visual design',
          zh: '产品功能视觉设计',
        }),
        credit('motionDesign', 'Ryan', {
          en: 'Feature motion series for e-commerce',
          zh: '电商详情页功能动效系列',
        }),
      ],
      tools: 'After Effects · Illustrator',
      stats: [
        {
          eyebrow: zh ? '动效条目' : 'GIF Loops',
          value: String(getEnabledCaseItems('jollying').filter((i) => i.role === 'Gallery Item').length),
          meta: zh ? '可在 Notion 自由增减' : 'Managed via Notion CMS',
        },
        { eyebrow: zh ? '落地场景' : 'Channel', value: 'E-Com', meta: zh ? '淘宝详情页实装' : 'Taobao Product Pages' },
        { eyebrow: zh ? '维度' : 'Medium', value: '2D', meta: 'Product Motion' },
        { eyebrow: zh ? '年份' : 'Year', value: '2021', meta: 'Luggage Brand' },
      ],
      gallery: buildGallery('jollying', lang, {
        descriptionEn: '',
        descriptionZh: '',
        columns: 3,
        aspect: 'auto',
        layout: 'masonry',
        showCaptions: false,
      }),
    },

    ca22: {
      id: 'ca22',
      theme: 'lime',
      year: '2022',
      eyebrow: zh ? '预告片与社媒宣发' : 'Trailer & Campaign',
      title: zh ? 'CA22 宣发预告' : 'Cthulhu Armageddon 2022',
      summary: zh
        ? '为社区角色扮演游戏打造发售预告片、先导片与社媒动态视觉，结合逐帧变形与旋转循环。'
        : 'Launch trailer, teasers, and cel-animated campaign assets for community-driven RPG CA22.',
      credits: [
        credit('illustration', 'Rio Zhang', {
          en: 'Character & key art',
          zh: '角色与主视觉插画',
        }),
        credit('celMotion', 'Ryan', {
          en: 'Trailer, teasers & loop craft',
          zh: '预告片、先导片与循环制作',
        }),
      ],
      tools: 'After Effects · Photoshop',
      stats: [
        { eyebrow: zh ? '视频成片' : 'Trailers', value: '4', meta: 'Trailer & Teasers' },
        { eyebrow: zh ? '动态循环' : 'Loops', value: '4', meta: 'Spin · Transform · Logo' },
        { eyebrow: zh ? '技法' : 'Craft', value: 'Cel', meta: '59fps Morph & 2D' },
        { eyebrow: zh ? '年份' : 'Year', value: '2022', meta: 'Campaign' },
      ],
      chapters: buildChapters('ca22', lang, {
        trailers: {
          en: 'Official launch trailer, website teaser, NFT cover loop, and vortex cel teaser.',
          zh: '发售主预告、官网交互先导片、NFT 封面循环与逐帧漩涡短片。',
        },
      }),
      gallery: buildGallery('ca22', lang, {
        descriptionEn: 'Spin, transform, and logo loop assets.',
        descriptionZh: '旋转、形态变换与标志循环动态。',
        columns: 4,
        aspect: '1/1',
      }),
    },

    'playground-3d': {
      id: 'playground-3d',
      theme: 'lime',
      year: zh ? '持续更新' : 'Ongoing',
      eyebrow: zh ? '三维视觉实验' : '3D Visual Lab',
      title: zh ? '3D 实验场' : 'Playground 3D',
      summary: zh
        ? '基于 Cinema 4D 的光影、材质、程序化几何与结构探索实验合集。'
        : 'Ongoing 3D lighting, material, and procedural form experiments crafted in Cinema 4D.',
      tools: 'Cinema 4D · Octane',
      stats: [
        {
          eyebrow: zh ? '渲染作品' : 'Renders',
          value: String(getEnabledCaseItems('playground-3d').filter((i) => i.role === 'Gallery Item').length),
          meta: 'Stills & Material Studies',
        },
        { eyebrow: zh ? '软件' : 'Tool', value: 'C4D', meta: 'Cinema 4D' },
        { eyebrow: zh ? '维度' : 'Medium', value: '3D', meta: 'Lighting & Form' },
        { eyebrow: zh ? '状态' : 'Status', value: 'Live', meta: zh ? '持续更新' : 'Ongoing' },
      ],
      gallery: buildGallery('playground-3d', lang, {
        descriptionEn: '25 lighting, shader, dynamics, and procedural form experiments — click any piece to inspect.',
        descriptionZh: '25 组完整 3D 动态与光影材质实验瀑布流（含 11 支动态模拟与 14 张静帧）——点击任意作品可放大预览详情。',
        columns: 3,
        aspect: 'auto',
        layout: 'masonry',
        showCaptions: false,
      }),
    },

    'repo-proposals': {
      id: 'repo-proposals',
      theme: 'vermilion',
      year: '2021–2024',
      eyebrow: zh ? '动态海报与未上线提案' : 'Experiments & Proposals',
      title: zh ? '自由实验与提案库' : 'Creative Repo',
      summary: zh
        ? '按媒介形态拆分呈现：上半部分为 16:9 横屏品牌标识提案、网页交互与角色短片播放器；下半部分为竖屏/异形动态海报与视觉实验瀑布流橱窗。'
        : 'Organized by medium: 16:9 widescreen brand proposals, web UI & character shorts in the chapter player, paired with an organic masonry window for vertical motion posters and packaging loops.',
      stats: [
        {
          eyebrow: zh ? '横屏短片' : '16:9 Reels',
          value: String(getEnabledCaseItems('repo-proposals').filter((i) => i.role === 'Chapter Clip').length),
          meta: zh ? '播放器逻辑' : 'Chapter Player',
        },
        {
          eyebrow: zh ? '动态海报' : 'Posters',
          value: String(getEnabledCaseItems('repo-proposals').filter((i) => i.role === 'Gallery Item').length),
          meta: zh ? '瀑布流橱窗' : 'Masonry Window',
        },
        { eyebrow: zh ? '跨度' : 'Span', value: '4 yrs', meta: '2021–2024' },
        { eyebrow: zh ? '维度' : 'Medium', value: '2D+3D', meta: 'Motion Exploration' },
      ],
      chapters: buildChapters('repo-proposals', lang, {
        'brand-logo-proposals': {
          en: 'Widescreen brand identity & logo motion proposals: AOJO eyewear, ReflexDesign monogram, optical 3D lens, generative dark UI curves, and tri-node symbol.',
          zh: '16:9 品牌与标识提案：AOJO 眼镜标识与线描变形、ReflexDesign 方块标、3D 光学镜片、暗色生成曲线与三节点标志。',
        },
        'films-web-shorts': {
          en: 'Narrative shorts & UI prototypes: Pao.Cake 3D loading bumper, 3D asset library web interaction, Toast & Butter hand-drawn short, and minimal liquid pour study.',
          zh: '叙事短片与交互原型：Pao.Cake 3D 加载片头、3D 资产库网页交互、手绘吐司涂黄油角色短片与极简撞色倾倒实验。',
        },
      }),
      gallery: buildGallery('repo-proposals', lang, {
        descriptionEn: '',
        descriptionZh: '',
        columns: 3,
        aspect: 'auto',
        layout: 'masonry',
        showCaptions: false,
      }),
    },
  };

  return map[id] ?? null;
}
