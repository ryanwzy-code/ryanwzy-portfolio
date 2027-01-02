import type { AppLang } from '../design-system/motion/MotionContext';
import type { CollectionCategoryId } from '../data/taxonomy';

export type ContentStatus = 'planned' | 'draft' | 'ongoing' | 'published';

export interface EssayEntry {
  id: string;
  index: string;
  title: string;
  topic: string;
  excerpt: string;
  date: string;
  readingTime?: string;
  status: ContentStatus;
  content?: string[];
}

export interface NoteEntry {
  id: string;
  date: string;
  category: string;
  body: string;
  status: ContentStatus;
}

export interface LogEntry {
  id: string;
  period: string;
  project: string;
  title: string;
  summary: string;
  status: ContentStatus;
}

export interface CollectionItem {
  id: string;
  category: CollectionCategoryId;
  title: string;
  date: string;
  note: string;
  sourceUrl?: string;
  imageSrc?: string;
}

export interface ThinkingData {
  eyebrow: string;
  title: string;
  lead: string;
  essaysIntro: string;
  notesEmptyTitle: string;
  notesEmptyBody: string;
  logsIntro: string;
  collectionsEyebrow: string;
  collectionsTitle: string;
  collectionsLead: string;
  collectionsEmptyTitle: string;
  collectionsEmptyBody: string;
  essays: EssayEntry[];
  notes: NoteEntry[];
  logs: LogEntry[];
  collections: CollectionItem[];
}

export const THINKING_BY_LANG: Record<AppLang, ThinkingData> = {
  en: {
    eyebrow: '02 / THINKING',
    title: 'Thinking',
    lead: 'Essays, notes and working logs on design, technology, creativity and life.',
    essaysIntro:
      'Long-form topics currently in outline and drafting stages. Nothing is disguised as published until finished.',
    notesEmptyTitle: 'No published notes yet',
    notesEmptyBody:
      'Short observations on AI, software craft, interaction details, and references will appear here over time.',
    logsIntro:
      'Ongoing build logs tracking real software, geometry, and design-system experiments.',
    collectionsEyebrow: 'COLLECTIONS',
    collectionsTitle: 'Collections',
    collectionsLead:
      'A personal archive of places, objects, culture, visual references, and experiences worth keeping.',
    collectionsEmptyTitle: 'Curation shelf ready — entries coming soon',
    collectionsEmptyBody:
      'Built as an editorial grid rather than a social feed. Genuine photographs, objects, books, and references will be curated here over time.',
    essays: [
      {
        id: 'beyond-motion-design',
        index: '01',
        title: 'Beyond Motion Design — What Happens When Designers Start Building?',
        topic: 'THE FUTURE OF DESIGN',
        excerpt:
          'How crossing from keyframes into working software changes the way a designer frames problems, constraints, and craft.',
        date: '2027',
        status: 'planned',
      },
      {
        id: 'end-of-making-things',
        index: '02',
        title: 'The End of Making Things? — Creativity in the Age of AI.',
        topic: 'AI & SOCIETY',
        excerpt:
          'When generation becomes cheap, where does authorship, taste, and the joy of making actually relocate?',
        date: '2027',
        status: 'planned',
      },
      {
        id: 'designing-for-agents',
        index: '03',
        title: 'Designing for Agents — How AI Changes the Way We Interact With Software.',
        topic: 'CREATIVITY & TECH',
        excerpt:
          'Notes on moving beyond static screens toward intent, delegation, and interfaces shared between humans and agents.',
        date: '2027',
        status: 'planned',
      },
      {
        id: 'what-makes-a-life-interesting',
        index: '04',
        title: 'What Makes a Life Interesting?',
        topic: 'LIFE & MEANING',
        excerpt:
          'Curiosity, side quests, and resisting the pull of turning every interest into a metric.',
        date: '2027',
        status: 'planned',
      },
      {
        id: 'personal-software-era',
        index: '05',
        title: 'The Personal Software Era.',
        topic: 'CREATIVITY & TECH',
        excerpt:
          'Why building tiny, hyper-specific utilities for an audience of one — like Formatto or AE scripts — is becoming a normal design habit.',
        date: '2027',
        status: 'planned',
      },
      {
        id: 'living-between-cities',
        index: '06',
        title: 'Living Between Cities.',
        topic: 'PERSONAL GROWTH',
        excerpt:
          'Reflections on studying in New York, working in Shanghai, and how physical environments quietly shape creative pace.',
        date: '2027',
        status: 'planned',
      },
    ],
    notes: [],
    logs: [
      {
        id: 'log-formatto',
        period: '2026—NOW',
        project: 'Formatto',
        title: 'Building a small native macOS media utility with AI-assisted coding',
        summary:
          'Iterating on APNG / WebP / GIF / MP4 transcoding, zoom/pan viewport, visual crop, and frame-by-frame review using SwiftUI + Cursor / Codex.',
        status: 'ongoing',
      },
      {
        id: 'log-chamferrig-web',
        period: '2026—NOW',
        project: 'ChamferRig',
        title: 'Porting After Effects chamfer geometry math into CSS shape() & 9-slice SVG',
        summary:
          'Translating circular vertex fillets on 45° bevels from ExtendScript into zero-ResizeObserver browser tokens with live interactive controls.',
        status: 'ongoing',
      },
      {
        id: 'log-portfolio-v02',
        period: '2027',
        project: 'Portfolio V02.1',
        title: 'Unifying typography, brand identity marks, and 3 orthogonal style axes',
        summary:
          'Establishing clear separation between Theme (9 accents), Style (Editorial / Tactile / Chamfer), and Mode (Dark / Light) across every page.',
        status: 'ongoing',
      },
    ],
    collections: [],
  },
  zh: {
    eyebrow: '02 / THINKING',
    title: '思考',
    lead: '关于设计、技术、创造力与生活的长篇写作、短篇随记与项目工作日志。',
    essaysIntro: '以下为正在构思与撰稿中的长篇选题，完成前均明确标注为筹备中，不伪装已发布文章。',
    notesEmptyTitle: '暂未发布随记',
    notesEmptyBody: '关于 AI、软件体验、设计观察与值得留存的只言片语将在此持续积累。',
    logsIntro: '记录正在进行中的独立软件、几何数学与设计系统真实实验进度。',
    collectionsEyebrow: 'COLLECTIONS',
    collectionsTitle: '个人收藏',
    collectionsLead: '关于空间、器物、电影书籍、视觉参考与真实体验的个人策展档案。',
    collectionsEmptyTitle: '收藏架已就绪 · 敬请期待',
    collectionsEmptyBody: '采用编辑画册式网格而非社交媒体流，真实摄影、设计器物与展览笔记将逐步精选收录。',
    essays: [
      {
        id: 'beyond-motion-design',
        index: '01',
        title: 'Beyond Motion Design — 当设计师开始亲手构建软件',
        topic: '设计的未来',
        excerpt: '当设计师从关键帧走向可运行软件，看待问题、约束与手艺的方式会发生什么变化？',
        date: '2027',
        status: 'planned',
      },
      {
        id: 'end-of-making-things',
        index: '02',
        title: 'The End of Making Things? — AI 时代的创造力',
        topic: 'AI 与社会',
        excerpt: '当生成变得廉价，作者性、审美判断与亲手创造的乐趣正在迁往哪里？',
        date: '2027',
        status: 'planned',
      },
      {
        id: 'designing-for-agents',
        index: '03',
        title: 'Designing for Agents — AI 如何重塑我们与软件的交互',
        topic: '创造力与技术',
        excerpt: '从静态界面走向意图表达与任务委托，人与智能体共享的界面正在如何演变。',
        date: '2027',
        status: 'planned',
      },
      {
        id: 'what-makes-a-life-interesting',
        index: '04',
        title: 'What Makes a Life Interesting?',
        topic: '生活与意义',
        excerpt: '好奇心、支线探索，以及如何抵御把所有热爱都量化成指标的惯性。',
        date: '2027',
        status: 'planned',
      },
      {
        id: 'personal-software-era',
        index: '05',
        title: 'The Personal Software Era — 个人软件时代',
        topic: '创造力与技术',
        excerpt: '为什么像 Formatto 或 AE 绑定脚本这样只为极小众需求打造的工具，正在成为设计师的新常态。',
        date: '2027',
        status: 'planned',
      },
      {
        id: 'living-between-cities',
        index: '06',
        title: 'Living Between Cities — 穿行于不同城市之间',
        topic: '心理学与成长',
        excerpt: '在纽约求学与上海工作之间，不同城市的空间节奏如何潜移默化地影响创作。',
        date: '2027',
        status: 'planned',
      },
    ],
    notes: [],
    logs: [
      {
        id: 'log-formatto',
        period: '2026—NOW',
        project: 'Formatto',
        title: '借助 AI 辅助编程构建轻量原生 macOS 媒体工具',
        summary: '持续打磨 APNG / WebP / GIF / MP4 转换、缩放平移画布、可视化裁切与逐帧审片流程。',
        status: 'ongoing',
      },
      {
        id: 'log-chamferrig-web',
        period: '2026—NOW',
        project: 'ChamferRig',
        title: '将 After Effects 倒角绑定几何移植到浏览器 CSS shape() 与九宫格描边',
        summary: '把 ExtendScript 中 45° 斜切顶点的圆角数学公式无损迁移至 Web，实现零 ResizeObserver 的实时调参。',
        status: 'ongoing',
      },
      {
        id: 'log-portfolio-v02',
        period: '2027',
        project: 'Portfolio V02.1',
        title: '统一字体层级、品牌图形标识与三套正交材质语言',
        summary: '梳理 Theme（9 套配色）、Style（Editorial / Tactile / Chamfer）与 Mode（Dark / Light）的严格解耦。',
        status: 'ongoing',
      },
    ],
    collections: [],
  },
};
