import type { AppLang } from '../design-system/motion/MotionContext';

export type ThinkingTab = 'essays' | 'notes' | 'logs' | 'archive';
export type ContentStatus = 'planned' | 'draft' | 'ongoing' | 'published';

export interface EssayEntry {
  id: string;
  index: string;
  title: string;
  topic: string;
  excerpt: string;
  date: string;
  readingTime: string;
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
  date: string;
  project: string;
  title: string;
  summary: string;
  status: ContentStatus;
}

export type ArchiveCategoryId = 'places' | 'objects' | 'culture' | 'visuals' | 'experiences';

export interface ArchiveCategory {
  id: ArchiveCategoryId;
  label: string;
  description: string;
}

export interface ArchiveItem {
  id: string;
  category: ArchiveCategoryId;
  title: string;
  date: string;
  note: string;
  tags: string[];
  imageSrc?: string;
}

export interface ThinkingData {
  eyebrow: string;
  title: string;
  lead: string;
  tabs: Record<ThinkingTab, string>;
  statusLabels: Record<ContentStatus, string>;
  essaysIntro: string;
  notesEmptyTitle: string;
  notesEmptyBody: string;
  logsIntro: string;
  archiveIntro: string;
  archiveEmptyTitle: string;
  archiveEmptyBody: string;
  essays: EssayEntry[];
  notes: NoteEntry[];
  logs: LogEntry[];
  archiveCategories: ArchiveCategory[];
  archiveItems: ArchiveItem[];
}

export const THINKING_BY_LANG: Record<AppLang, ThinkingData> = {
  en: {
    eyebrow: 'Personal Archive · Writing & Ideas',
    title: 'Thinking',
    lead: 'An evolving notebook on design, motion, technology, creative tools, and everyday observations. Planned topics are marked explicitly as drafts — nothing here is padded.',
    tabs: {
      essays: 'Essays',
      notes: 'Notes',
      logs: 'Logs',
      archive: 'Archive',
    },
    statusLabels: {
      planned: 'Coming Soon · Planned Topic',
      draft: 'Draft in Progress',
      ongoing: 'Ongoing Log',
      published: 'Published',
    },
    essaysIntro:
      'Long-form explorations currently in outline and drafting stages. Real published essays will replace these placeholders as they are written.',
    notesEmptyTitle: 'Short observations — opening soon',
    notesEmptyBody:
      'A quiet stream for single thoughts on AI, software craft, design details, and quotes worth revisiting. No filler entries published yet.',
    logsIntro:
      'Working notes from ongoing builds, experiments, and workflow shifts.',
    archiveIntro:
      'A curated personal space for places, objects, films, books, visuals, and experiences that shape my taste — built as an editorial grid rather than a social feed.',
    archiveEmptyTitle: 'Curation shelf ready — entries coming soon',
    archiveEmptyBody:
      'Select any category above. Real photographs, design objects, exhibitions, and reading notes will be added gradually over time.',
    essays: [
      {
        id: 'beyond-motion-design',
        index: '01',
        title: 'Beyond Motion Design — What Happens When Designers Start Building?',
        topic: 'The Future of Design',
        excerpt:
          'How crossing from keyframes into working software changes the way a designer frames problems, constraints, and craft.',
        date: 'Planned · 2027',
        readingTime: 'Drafting',
        status: 'planned',
      },
      {
        id: 'end-of-making-things',
        index: '02',
        title: 'The End of Making Things? — Creativity in the Age of AI.',
        topic: 'AI & Society',
        excerpt:
          'When generation becomes cheap, where does authorship, taste, and the joy of making actually relocate?',
        date: 'Planned · 2027',
        readingTime: 'Drafting',
        status: 'planned',
      },
      {
        id: 'designing-for-agents',
        index: '03',
        title: 'Designing for Agents — How AI Changes the Way We Interact With Software.',
        topic: 'Creativity & Technology',
        excerpt:
          'Notes on moving beyond static screens toward intent, delegation, and interfaces shared between humans and agents.',
        date: 'Planned · 2027',
        readingTime: 'Drafting',
        status: 'planned',
      },
      {
        id: 'what-makes-a-life-interesting',
        index: '04',
        title: 'What Makes a Life Interesting?',
        topic: 'Life & Meaning',
        excerpt:
          'Curiosity, side quests, and resisting the pull of turning every interest into a metric.',
        date: 'Planned · 2027',
        readingTime: 'Drafting',
        status: 'planned',
      },
      {
        id: 'personal-software-era',
        index: '05',
        title: 'The Personal Software Era.',
        topic: 'Creativity & Technology',
        excerpt:
          'Why building tiny, hyper-specific utilities for an audience of one — like Formatto or AE scripts — is becoming a normal design habit.',
        date: 'Planned · 2027',
        readingTime: 'Drafting',
        status: 'planned',
      },
      {
        id: 'living-between-cities',
        index: '06',
        title: 'Living Between Cities.',
        topic: 'Psychology & Personal Growth',
        excerpt:
          'Reflections on moving between Dalian, New York, and Shanghai — and how physical spaces quietly rewrite creative rhythm.',
        date: 'Planned · 2027',
        readingTime: 'Drafting',
        status: 'planned',
      },
    ],
    notes: [],
    logs: [
      {
        id: 'log-formatto',
        date: '2026 – 2027',
        project: 'Formatto',
        title: 'Building a small macOS media utility',
        summary:
          'Iterating on APNG/WebP/GIF/MP4 conversion, zoom/pan inspection, crop, and frame-by-frame review using AI-assisted Swift workflows.',
        status: 'ongoing',
      },
      {
        id: 'log-ae-tools',
        date: '2026',
        project: 'AE Tools',
        title: 'Parametric chamfer geometry across After Effects & the web',
        summary:
          'Porting the ChamferRig v1.1 vertex-rounding math from ExtendScript into a lightweight CSS shape() + 9-slice SVG system for this site.',
        status: 'ongoing',
      },
      {
        id: 'log-ai-workflows',
        date: '2026 – 2027',
        project: 'Workflows',
        title: 'Exploring AI-assisted design engineering',
        summary:
          'Testing where Cursor and coding agents accelerate prototyping, token governance, and small tool creation — and where human visual judgment remains essential.',
        status: 'ongoing',
      },
    ],
    archiveCategories: [
      { id: 'places', label: 'Places', description: 'Cities, architecture, spaces, and exhibitions.' },
      { id: 'objects', label: 'Objects', description: 'Products, tools, hardware, and everyday design artifacts.' },
      { id: 'culture', label: 'Culture', description: 'Films, music, books, and ideas worth returning to.' },
      { id: 'visuals', label: 'Visuals', description: 'Photography, graphic references, and kinetic fragments.' },
      { id: 'experiences', label: 'Experiences', description: 'Movement, travel, and moments outside the screen.' },
    ],
    archiveItems: [],
  },
  zh: {
    eyebrow: '个人档案 · 写作与想法',
    title: 'Thinking · 思考',
    lead: '持续记录关于设计、动态、技术、自研工具与日常观察的个人笔记本。尚未成文的选题均明确标注为计划中，不伪装成已发布文章。',
    tabs: {
      essays: '长文 Essays',
      notes: '随记 Notes',
      logs: '实验日志 Logs',
      archive: '灵感档案 Archive',
    },
    statusLabels: {
      planned: '筹备中 · 待写选题',
      draft: '草稿撰写中',
      ongoing: '持续更新中',
      published: '已发布',
    },
    essaysIntro:
      '以下为正在构思与起草的长期选题，待真正完成后会逐步替换为完整文章。',
    notesEmptyTitle: '短篇随记 — 即将开始记录',
    notesEmptyBody:
      '用于收藏关于 AI、产品细节、设计观察与值得回味的句子。目前保留空白结构，不填充虚假条目。',
    logsIntro:
      '记录正在进行的工具开发、创意编程实验与工作流探索进度。',
    archiveIntro:
      '按策展方式整理塑造个人审美的城市空间、器物、文化作品、视觉碎片与生活体验——不是社交媒体时间流，而是安静的个人收藏室。',
    archiveEmptyTitle: '个人策展架已就绪 — 陆续收录真实收藏',
    archiveEmptyBody:
      '上方分类结构已建立，后续会逐步填入真实摄影、器物、展览与阅读记录，不伪造占位收藏。',
    essays: [
      {
        id: 'beyond-motion-design',
        index: '01',
        title: 'Beyond Motion Design — 当设计师开始亲手构建软件',
        topic: '设计的未来',
        excerpt: '从关键帧跨越到可运行的软件与原型后，设计师看待问题、约束与细节的方式会发生怎样的变化？',
        date: '计划选题 · 2027',
        readingTime: '筹备中',
        status: 'planned',
      },
      {
        id: 'end-of-making-things',
        index: '02',
        title: 'The End of Making Things? — AI 时代的创造力',
        topic: 'AI 与社会',
        excerpt: '当生成变得廉价，作者性、审美判断以及「亲手做东西」的乐趣会迁移到哪里？',
        date: '计划选题 · 2027',
        readingTime: '筹备中',
        status: 'planned',
      },
      {
        id: 'designing-for-agents',
        index: '03',
        title: 'Designing for Agents — AI 如何重塑我们与软件的交互',
        topic: '创造力与技术',
        excerpt: '从静态界面走向意图表达与任务委派：人与 Agent 共享的交互范式观察。',
        date: '计划选题 · 2027',
        readingTime: '筹备中',
        status: 'planned',
      },
      {
        id: 'what-makes-a-life-interesting',
        index: '04',
        title: 'What Makes a Life Interesting?',
        topic: '生活与意义',
        excerpt: '关于好奇心、支线探索，以及如何避免把每一种热爱都异化成 KPI。',
        date: '计划选题 · 2027',
        readingTime: '筹备中',
        status: 'planned',
      },
      {
        id: 'personal-software-era',
        index: '05',
        title: 'The Personal Software Era · 个人软件时代',
        topic: '创造力与技术',
        excerpt: '为什么为自己做一款极小、极精准的工具（如 Formatto 或 AE 脚本）正在成为设计师的新常态。',
        date: '计划选题 · 2027',
        readingTime: '筹备中',
        status: 'planned',
      },
      {
        id: 'living-between-cities',
        index: '06',
        title: 'Living Between Cities · 城市之间',
        topic: '心理与成长',
        excerpt: '在大连、纽约与上海之间迁徙的切身感受——物理空间如何悄然改写人的创作节奏。',
        date: '计划选题 · 2027',
        readingTime: '筹备中',
        status: 'planned',
      },
    ],
    notes: [],
    logs: [
      {
        id: 'log-formatto',
        date: '2026 – 2027',
        project: 'Formatto',
        title: '打磨一款轻量 macOS 媒体工作台',
        summary:
          '持续迭代 APNG/WebP/GIF/MP4 格式转换、缩放平移、裁切与逐帧拉片体验，并记录借助 AI 辅助编程从设计稿走到原生软件的过程。',
        status: 'ongoing',
      },
      {
        id: 'log-ae-tools',
        date: '2026',
        project: 'AE Tools',
        title: '让 ChamferRig 参数化几何跨平台运行到 Web',
        summary:
          '把 After Effects 中 ChamferRig v1.1 的 8 顶点圆弧倒角算法移植到网站的 CSS shape() + 9-Slice SVG 描边系统中。',
        status: 'ongoing',
      },
      {
        id: 'log-ai-workflows',
        date: '2026 – 2027',
        project: 'Workflows',
        title: '探索 AI 辅助的设计工程工作流',
        summary:
          '记录 Cursor 等工具在设计系统治理、交互原型与自研小工具中的真实提效边界，以及视觉直觉不可替代的部分。',
        status: 'ongoing',
      },
    ],
    archiveCategories: [
      { id: 'places', label: '空间 Places', description: '城市、建筑、空间与展览。' },
      { id: 'objects', label: '器物 Objects', description: '产品、工具与日常设计物件。' },
      { id: 'culture', label: '文化 Culture', description: '电影、音乐、书籍与值得反复阅读的观点。' },
      { id: 'visuals', label: '视觉 Visuals', description: '摄影、平面灵感与动态视觉切片。' },
      { id: 'experiences', label: '体验 Experiences', description: '运动、旅行与屏幕之外的真实体验。' },
    ],
    archiveItems: [],
  },
};
