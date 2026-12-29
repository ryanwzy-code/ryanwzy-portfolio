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
  src: string;
  type: 'video' | 'image';
  order: number;
  enabled: boolean;
  note?: string;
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

export interface CaseStudyData {
  id: string;
  theme: ThemeId;
  year: string;
  title: string;
  eyebrow: string;
  summary: string;
  credits?: string;
  tools?: string;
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

export const CASE_STUDY_IDS = [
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
  'glassfx',
  'gridwarp',
  'cosmic',
  'chamfergrid',
  'chamferrig',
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
  for (const id of CASE_STUDY_IDS) {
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
    durationLabel: row.note || '16:9 · Motion',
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
      label: i.title,
      caption: i.note || undefined,
    })),
  };
}

export function getCaseStudy(id: string, lang: AppLang): CaseStudyData | null {
  const zh = lang === 'zh';

  const map: Record<string, CaseStudyData> = {
    tiktok: {
      id: 'tiktok',
      theme: 'tiktok',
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
      theme: 'kinetic',
      year: '2023',
      eyebrow: zh ? '产品引导动效' : 'Product · Onboarding',
      title: zh ? '蚂蚁财富' : 'Ant Fortune',
      summary: zh
        ? '金融理财产品新手引导流程的节奏编排与交互动效设计。'
        : 'Product onboarding choreography and core user-flow motion design for Ant Fortune.',
      credits: 'Visual: Wangzaizai · Motion: Ryan',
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
      theme: 'kinetic',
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
      theme: 'paper',
      year: '2022',
      eyebrow: zh ? '品牌发布片 · 2D & 3D' : 'Brand Identity Film · 2D & 3D',
      title: zh ? 'GTN9 品牌升级' : 'GTN9 Rebrand',
      summary: zh
        ? '在 ReflexDesign 工作室为创意版权平台 GTN9 打造的 2023 新视觉动态原理与品牌发布影片。'
        : 'Created at ReflexDesign studio to unveil GTN9’s 2023 visual identity and core motion principles.',
      credits: 'Art Director: iso50 · Design: iso50 · Script & Motion: Ryan',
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
      theme: 'paper',
      year: '2022',
      eyebrow: zh ? '品牌发布短片 · 2D & 3D' : 'Brand Launch Film · 2D & 3D',
      title: zh ? 'MASOOMAKE 品牌发布' : 'MASOOMAKE Launch',
      summary: zh
        ? '在 ReflexDesign 工作室为女鞋品牌 MASOOMAKE 打造的年轻化 2D 与 3D 融合品牌发布影片。'
        : 'Youthful 2D & 3D brand publishing animation created at ReflexDesign studio for MASOOMAKE.',
      credits: 'Design: JiangJiang, Kaka · Script: Yuki · Motion: Ryan',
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
      theme: 'paper',
      year: '2022–2023',
      eyebrow: zh ? '标志与逐帧动效' : 'Logo & Cel Motion',
      title: zh ? 'BeStar 咖啡' : 'BeStar',
      summary: zh
        ? '围绕 ReflexDesign 提供的两套品牌升级方案，分别完成质感手绘 vs 极简、长版 vs 短版的双方向标志动态演绎。'
        : 'Dual-direction dynamic logo interpretations created for two rebranding proposals at ReflexDesign.',
      credits: 'Art Director: kaka · Design: kaka, 77 · Script: Ryan, kaka · Motion: Ryan',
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
      theme: 'kinetic',
      year: '2022',
      eyebrow: zh ? '品牌动态规范' : 'Brand Identity System',
      title: 'Flipos',
      summary: zh
        ? '围绕标志性斜杠与“!”核心图形，在 ReflexDesign 打造的零售软件品牌动态资产体系。'
        : 'Motion identity assets built around the signature slash and exclamation mark for retail SaaS brand Flipos.',
      credits: 'Art Director & Design: KaKa · Motion: Ryan',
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
      theme: 'paper',
      year: '2021',
      eyebrow: zh ? '产品特性系列动效' : 'Product Feature Series',
      title: zh ? 'Jollying 箱包' : 'Jollying',
      summary: zh
        ? '为新锐箱包品牌打造的系列产品功能特性短动效，直接应用于淘宝电商详情页与品牌视觉系统。'
        : 'Short-form product feature animations tailored for Jollying’s e-commerce pages and brand rollout.',
      credits: 'Design: TaoGraphicDesign · Motion: Ryan',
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
      theme: 'kinetic',
      year: '2022',
      eyebrow: zh ? '预告片与社媒宣发' : 'Trailer & Campaign',
      title: zh ? 'CA22 宣发预告' : 'Cthulhu Armageddon 2022',
      summary: zh
        ? '为社区角色扮演游戏打造发售预告片、先导片与社媒动态视觉，结合逐帧变形与旋转循环。'
        : 'Launch trailer, teasers, and cel-animated campaign assets for community-driven RPG CA22.',
      credits: 'Illustration: Rio Zhang · Cel & Motion: Ryan',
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
      theme: 'kinetic',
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
        descriptionEn: '14 lighting, shader, and geometric form studies.',
        descriptionZh: '14 张独立光影与材质静帧实验。',
        columns: 3,
        aspect: 'auto',
      }),
    },

    'repo-proposals': {
      id: 'repo-proposals',
      theme: 'paper',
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

    glassfx: {
      id: 'glassfx',
      theme: 'kinetic',
      year: '2026',
      eyebrow: zh ? 'After Effects 原生插件' : 'AE Native Plugin',
      title: 'GlassFX',
      summary: zh
        ? '基于 After Effects C++ SDK 自研的光学玻璃折射插件，支持对形状、文字与遮罩图层开启调节图层开关，实时计算透镜放大、倒角折射、磨砂扩散与色散边缘光。'
        : 'Native After Effects C++ optical glass refraction plugin with live shape/text geometry reading, curved bevel magnification, frosted diffusion, and prismatic dispersion.',
      tools: 'C++17 · AE SDK · Apple Silicon',
      externalLink: {
        label: 'Documentation',
        href: 'https://app.notion.com/p/43d410167c658193b038cc532353d69f',
      },
      stats: [
        { eyebrow: zh ? '形态' : 'Type', value: 'Plugin', meta: 'GlassFX.plugin' },
        { eyebrow: zh ? '核心' : 'Engine', value: 'C++17', meta: 'MFR Multi-Frame' },
        { eyebrow: zh ? '平台' : 'Arch', value: 'arm64', meta: 'macOS Apple Silicon' },
        { eyebrow: zh ? '年份' : 'Year', value: '2026', meta: 'v1.0.1' },
      ],
      heroReel: buildHeroReel('glassfx', lang),
    },

    gridwarp: {
      id: 'gridwarp',
      theme: 'kinetic',
      year: '2026',
      eyebrow: zh ? 'After Effects 原生插件' : 'AE Native Plugin',
      title: 'GridWarp',
      summary: zh
        ? '支持在 AE 视口直接拖拽网格线的弹性变形插件，内置邻域弹性衰减、抗交叉间距保护、程序化波浪动画与可渲染网格描边。'
        : 'Native After Effects elastic grid deformation plugin with direct viewer line dragging, neighbor falloff profiles, procedural wave animation, and renderable grid strokes.',
      tools: 'C++17 · AE SDK · Apple Silicon',
      externalLink: {
        label: 'Documentation',
        href: 'https://app.notion.com/p/439410167c6581a4b26bd05f87d134da',
      },
      stats: [
        { eyebrow: zh ? '形态' : 'Type', value: 'Plugin', meta: 'GridWarp.plugin' },
        { eyebrow: zh ? '网格' : 'Grid', value: '64×64', meta: 'Direct Viewer Drag' },
        { eyebrow: zh ? '采样' : 'Quality', value: 'Bicubic', meta: 'Catmull-Rom' },
        { eyebrow: zh ? '年份' : 'Year', value: '2026', meta: 'v1.0.1' },
      ],
      heroReel: buildHeroReel('gridwarp', lang),
    },

    cosmic: {
      id: 'cosmic',
      theme: 'kinetic',
      year: '2026',
      eyebrow: zh ? 'After Effects 原生插件' : 'AE Native Plugin',
      title: 'Cosmic',
      summary: zh
        ? '面向动态设计的 Oklab 感知渐变与深度场插件，内置 8 套预设色板、双半径高光保护辉光、胶片颗粒与光学边缘散焦。'
        : 'Perceptual Oklab gradient & procedural depth-field plugin for After Effects featuring 8 curated palettes, highlight-protected dual-radius glow, film grain, and optical diffusion.',
      tools: 'C++17 · Oklab · AE SDK',
      externalLink: {
        label: 'Documentation',
        href: 'https://app.notion.com/p/439410167c6581158e99c9778dbe6aaa',
      },
      stats: [
        { eyebrow: zh ? '形态' : 'Type', value: 'Plugin', meta: 'Cosmic.plugin' },
        { eyebrow: zh ? '色彩' : 'Space', value: 'Oklab', meta: '8 Presets + Custom' },
        { eyebrow: zh ? '光效' : 'Look', value: 'Glow', meta: 'Highlight Protected' },
        { eyebrow: zh ? '年份' : 'Year', value: '2026', meta: 'v1.2.0' },
      ],
      heroReel: buildHeroReel('cosmic', lang),
    },

    chamfergrid: {
      id: 'chamfergrid',
      theme: 'kinetic',
      year: '2026',
      eyebrow: zh ? 'After Effects 扩展面板' : 'AE ScriptUI Panel',
      title: 'ChamferGrid',
      summary: zh
        ? '基于 ChamferRig 倒角几何构建的模块化动效网格面板，提供 Grid / Carousel / Orbit / Marquee / Deck / Bento 六大模板与空间场/波浪/随机效应器。'
        : 'Dockable After Effects ScriptUI panel for procedural chamfer grids, carousels, orbits, decks, and recursive Bento layouts driven by spatial fields and pattern effectors.',
      tools: 'ExtendScript · Essential Properties',
      externalLink: {
        label: 'Documentation',
        href: 'https://app.notion.com/p/439410167c658144bcd0e6b4405742b7',
      },
      stats: [
        { eyebrow: zh ? '模板' : 'Templates', value: '06', meta: 'Grid · Bento · Orbit' },
        { eyebrow: zh ? '效应器' : 'Effectors', value: '06', meta: 'Fields · Wave · Random' },
        { eyebrow: zh ? '形态' : 'Type', value: 'Script', meta: 'ScriptUI Panel' },
        { eyebrow: zh ? '年份' : 'Year', value: '2026', meta: 'v1.0.1' },
      ],
      heroReel: buildHeroReel('chamfergrid', lang),
    },

    chamferrig: {
      id: 'chamferrig',
      theme: 'kinetic',
      year: '2026',
      eyebrow: zh ? 'After Effects 扩展面板' : 'AE ScriptUI Panel',
      title: 'ChamferRig',
      summary: zh
        ? '一键生成可动画参数化倒角矩形，或为任意形状图层顶点绑定实时倒角与圆角滑块，支持单点控制、一键烘焙与 KBar 快捷调用。'
        : 'Procedural chamfered shape & per-vertex rigging panel for After Effects with live chamfer/round-corner sliders, lowest-missing-index vertex units, and one-click bake.',
      tools: 'ExtendScript · KBar · JS Expressions',
      externalLink: {
        label: 'Documentation',
        href: 'https://app.notion.com/p/439410167c6581e88594d78f4f6e206c',
      },
      stats: [
        { eyebrow: zh ? '模式' : 'Modes', value: '02', meta: 'Rect & Any Shape' },
        { eyebrow: zh ? '集成' : 'Workflow', value: 'KBar', meta: 'Rig · Bake · Delete' },
        { eyebrow: zh ? '形态' : 'Type', value: 'Script', meta: 'ScriptUI Panel' },
        { eyebrow: zh ? '年份' : 'Year', value: '2026', meta: 'v1.1.0' },
      ],
      heroReel: buildHeroReel('chamferrig', lang),
    },
  };

  return map[id] ?? null;
}
