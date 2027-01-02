import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useDesignSystem } from '../design-system/motion/MotionContext';
import { Button, Card, Divider, Tag } from '../design-system/primitives/Primitives';
import { SectionHeader } from '../design-system/containers/Containers';
import {
  BrandLogo,
  CategorySymbol,
  ThemeMotif,
  type CategorySymbolId,
} from '../design-system/identity/Identity';
import { getSiteProfile } from '../content/profile';
import {
  CANONICAL_PROJECTS,
  formatProjectMeta,
  STATUS_LABELS,
  type WorkCategoryId,
} from '../data/taxonomy';
import { THINKING_BY_LANG } from '../content/thinking';
import './HomePage.css';

interface FeaturedHomeItem {
  id: string;
  brandId: string;
  title: string;
  category: WorkCategoryId;
  year: string;
  summary: string;
  poster: string;
  status?: 'in-progress';
  targetView: 'work' | 'playground';
  caseId?: string;
}

const CAPABILITY_ITEMS: Record<
  'en' | 'zh',
  Array<{ symbol: CategorySymbolId; title: string; description: string }>
> = {
  en: [
    {
      symbol: 'product',
      title: 'Product Experience',
      description:
        'Designing clear interaction flows and UX motion across mobile apps and automotive interfaces.',
    },
    {
      symbol: 'motion',
      title: 'Motion & Visual Systems',
      description:
        'Crafting 2D/3D launch films, brand motion languages, and scalable video template systems.',
    },
    {
      symbol: 'creative-tech',
      title: 'Creative Technology',
      description:
        'Bridging visual design with engineering — from Blender-to-Unity look-dev to parametric rigging.',
    },
    {
      symbol: 'tools',
      title: 'AI & Independent Tools',
      description:
        'Building focused native software utilities and After Effects plugins through AI-assisted workflows.',
    },
  ],
  zh: [
    {
      symbol: 'product',
      title: '产品体验',
      description: '在移动应用与车端界面中，通过交互与动效厘清状态反馈与信息层级。',
    },
    {
      symbol: 'motion',
      title: '动态与视觉系统',
      description: '构建兼具审美与复用性的 2D/3D 品牌影片、动态语言与模块化视频模板。',
    },
    {
      symbol: 'creative-tech',
      title: '创意技术',
      description: '连接视觉审美与工程实现——从 Blender → Unity 3D 还原到参数化 Web/AE 原型。',
    },
    {
      symbol: 'tools',
      title: 'AI 与独立小工具',
      description: '借助 AI 辅助编程工作流，将真实创作痛点转化为原生桌面工具与插件。',
    },
  ],
};

const HOME_COPY = {
  en: {
    ctaWork: 'Explore Work',
    ctaThinking: 'Read Thinking',
    ctaAbout: 'About Me',
    workEyebrow: '01 / WORK',
    workTitle: 'Selected Work',
    workDesc: 'A selection of product experiences, motion systems, and creative technology.',
    viewAll: 'VIEW ALL',
    viewProject: 'View Project',
    capEyebrow: '02 / CAPABILITIES',
    capTitle: 'What I Explore',
    capDesc: 'Four disciplines shaping how I design, prototype, and build digital experiences.',
    thinkingEyebrow: '03 / THINKING',
    thinkingTitle: 'Thinking',
    thinkingDesc: 'Notes, working logs, and essays on design, technology, creativity, and everyday life.',
    openThinking: 'ALL THINKING',
    thinkingNote: 'No essays published yet — active build logs below, planned topics inside Thinking.',
    playEyebrow: '04 / PLAYGROUND',
    playTitle: 'Playground',
    playDesc: 'Experiments, tools, and systems built through curiosity.',
    openPlayground: 'ENTER PLAYGROUND',
    playItems: [
      {
        symbol: 'experiments' as CategorySymbolId,
        category: 'EXPERIMENTS',
        brandId: 'chamferrig',
        title: 'ChamferRig Web Sandbox',
        summary: 'Interactive circular vertex-fillet geometry ported from my After Effects script.',
        action: 'Try Sandbox',
        target: 'playground' as const,
      },
      {
        symbol: 'systems' as CategorySymbolId,
        category: 'SYSTEMS',
        brandId: 'playground-3d',
        title: 'Design System Lab',
        summary: '3-layer token architecture, 9 color themes, 3 material styles, and visual comparison matrix.',
        action: 'Inspect System',
        target: 'studio' as const,
      },
      {
        symbol: 'tools' as CategorySymbolId,
        category: 'TOOLS',
        brandId: 'formatto',
        title: 'Formatto',
        summary: 'Native macOS utility for APNG / WebP / GIF / MP4 conversion, crop, and frame review.',
        action: 'View Tool',
        target: 'formatto' as const,
      },
    ],
  },
  zh: {
    ctaWork: '浏览作品',
    ctaThinking: '阅读思考',
    ctaAbout: '关于我',
    workEyebrow: '01 / WORK',
    workTitle: '精选作品',
    workDesc: '覆盖产品体验、动态系统与创意技术的代表性项目。',
    viewAll: '查看全部',
    viewProject: '查看项目',
    capEyebrow: '02 / CAPABILITIES',
    capTitle: '探索方向',
    capDesc: '围绕四个相互交汇的实践方向展开设计、原型与工具构建。',
    thinkingEyebrow: '03 / THINKING',
    thinkingTitle: '思考与日志',
    thinkingDesc: '关于设计、技术、创造力与日常生活的持续观察与项目日志。',
    openThinking: '进入思考',
    thinkingNote: '长篇文章正在撰稿筹备中——下方为进行中的真实项目日志。',
    playEyebrow: '04 / PLAYGROUND',
    playTitle: '实验空间',
    playDesc: '出于好奇心构建的交互实验、自研工具与个人设计系统。',
    openPlayground: '进入实验场',
    playItems: [
      {
        symbol: 'experiments' as CategorySymbolId,
        category: '交互实验',
        brandId: 'chamferrig',
        title: 'ChamferRig Web 沙盒',
        summary: '将自研 AE 倒角绑定脚本的几何数学移植到浏览器中实时交互调参。',
        action: '体验沙盒',
        target: 'playground' as const,
      },
      {
        symbol: 'systems' as CategorySymbolId,
        category: '设计系统',
        brandId: 'playground-3d',
        title: '个人设计实验室',
        summary: '三层语义 Token、9 套色彩主题、3 种材质语言与全量对比矩阵。',
        action: '打开实验室',
        target: 'studio' as const,
      },
      {
        symbol: 'tools' as CategorySymbolId,
        category: '自研工具',
        brandId: 'formatto',
        title: 'Formatto',
        summary: '原生 macOS 媒体转换、裁切与逐帧审片工具（APNG / WebP / GIF / MP4）。',
        action: '查看案例',
        target: 'formatto' as const,
      },
    ],
  },
};

export function HomePage() {
  const { lang, theme, setView, setActiveCaseId } = useDesignSystem();
  const profile = getSiteProfile(lang);
  const copy = HOME_COPY[lang];
  const thinking = THINKING_BY_LANG[lang];
  const capabilities = CAPABILITY_ITEMS[lang];

  const selectedWork: FeaturedHomeItem[] = [
    {
      id: 'firefly',
      brandId: CANONICAL_PROJECTS.firefly.brandId,
      title: CANONICAL_PROJECTS.firefly.title,
      category: 'product',
      year: CANONICAL_PROJECTS.firefly.year,
      summary: lang === 'zh' ? CANONICAL_PROJECTS.firefly.summaryZh : CANONICAL_PROJECTS.firefly.summaryEn,
      poster: '/assets/previews/firefly.jpg',
      targetView: 'work',
      caseId: 'firefly',
    },
    {
      id: 'tiktok',
      brandId: CANONICAL_PROJECTS.tiktok.brandId,
      title: CANONICAL_PROJECTS.tiktok.title,
      category: 'motion',
      year: CANONICAL_PROJECTS.tiktok.year,
      summary: lang === 'zh' ? CANONICAL_PROJECTS.tiktok.summaryZh : CANONICAL_PROJECTS.tiktok.summaryEn,
      poster: '/assets/previews/tiktok.jpg',
      targetView: 'work',
      caseId: 'tiktok',
    },
    {
      id: 'formatto',
      brandId: CANONICAL_PROJECTS.formatto.brandId,
      title: CANONICAL_PROJECTS.formatto.title,
      category: 'creative-tech',
      year: CANONICAL_PROJECTS.formatto.year,
      summary: lang === 'zh' ? CANONICAL_PROJECTS.formatto.summaryZh : CANONICAL_PROJECTS.formatto.summaryEn,
      poster: '/assets/previews/formatto.jpg',
      status: 'in-progress',
      targetView: 'work',
      caseId: 'formatto',
    },
    {
      id: 'creative-tools',
      brandId: 'chamferrig',
      title: lang === 'zh' ? 'Creative Tools · 自研工具集' : 'Creative Tools',
      category: 'creative-tech',
      year: '2026—NOW',
      summary:
        lang === 'zh'
          ? '包含 GlassFX、GridWarp、Cosmic、ChamferGrid 与 ChamferRig 五款原生 After Effects 插件与脚本。'
          : 'Five native After Effects C++ plugins and parametric scripts: GlassFX, GridWarp, Cosmic, ChamferGrid, and ChamferRig.',
      poster: '/assets/previews/chamferrig.jpg',
      targetView: 'playground',
    },
  ];

  const openProject = (item: FeaturedHomeItem) => {
    if (item.targetView === 'work' && item.caseId) {
      setActiveCaseId(item.caseId);
      setView('work');
    } else {
      setActiveCaseId(null);
      setView(item.targetView);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openPlayItem = (target: 'playground' | 'studio' | 'formatto') => {
    if (target === 'formatto') {
      setActiveCaseId('formatto');
      setView('work');
    } else {
      setActiveCaseId(null);
      setView(target);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="hm-page">
      {/* HERO */}
      <section className="hm-hero">
        <div className="hm-identity-line">
          <span className="hm-name">{profile.name}</span>
          <span className="hm-sep" aria-hidden="true">
            /
          </span>
          <span className="hm-role">
            <ThemeMotif theme={theme} size={12} />
            {profile.role}
          </span>
        </div>

        <h1 className="hm-headline">{profile.headline}</h1>

        <p className="hm-description">{profile.subhead}</p>
        <p className="hm-secondary">{profile.secondary}</p>

        <div className="hm-hero-actions">
          <Button variant="primary" onClick={() => setView('work')}>
            {copy.ctaWork}
            <ArrowRight size={14} strokeWidth={1.7} />
          </Button>
          <Button variant="subtle" onClick={() => setView('thinking')}>
            {copy.ctaThinking}
          </Button>
          <Button variant="ghost" onClick={() => setView('about')}>
            {copy.ctaAbout}
          </Button>
        </div>
      </section>

      <Divider />

      {/* 01 — SELECTED WORK */}
      <section className="hm-section">
        <SectionHeader
          eyebrow={copy.workEyebrow}
          symbol="work"
          title={copy.workTitle}
          description={copy.workDesc}
          showThemeMotif
          action={
            <Button variant="ghost" onClick={() => setView('work')}>
              {copy.viewAll}
              <ArrowUpRight size={14} strokeWidth={1.6} />
            </Button>
          }
        />

        <div className="hm-work-grid">
          {selectedWork.map((item) => (
            <Card
              key={item.id}
              className="hm-work-card"
              role="button"
              tabIndex={0}
              onClick={() => openProject(item)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openProject(item);
                }
              }}
            >
              <div className="hm-work-top">
                <div className="hm-work-brand">
                  <BrandLogo id={item.brandId} size={24} />
                  <span className="hm-work-meta ds-num">
                    {formatProjectMeta(item.category, item.year, lang)}
                  </span>
                </div>
                {item.status && (
                  <Tag kind="status" status={item.status}>
                    {lang === 'zh'
                      ? STATUS_LABELS[item.status].zh
                      : STATUS_LABELS[item.status].en}
                  </Tag>
                )}
              </div>

              <div className="hm-work-copy">
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
              </div>

              <div className="hm-work-media">
                <img src={item.poster} alt={item.title} loading="lazy" />
              </div>

              <div className="hm-work-foot">
                <Tag kind="category">{formatProjectMeta(item.category, item.year, lang).split(' · ')[0]}</Tag>
                <span className="hm-work-cta">
                  {copy.viewProject}
                  <ArrowUpRight size={14} strokeWidth={1.6} />
                </span>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <Divider />

      {/* 02 — CAPABILITIES */}
      <section className="hm-section">
        <SectionHeader
          eyebrow={copy.capEyebrow}
          symbol="creative-tech"
          title={copy.capTitle}
          description={copy.capDesc}
        />

        <div className="hm-cap-grid">
          {capabilities.map((cap) => (
            <div key={cap.title} className="hm-cap-item">
              <div className="hm-cap-head">
                <CategorySymbol id={cap.symbol} size={15} />
                <h3>{cap.title}</h3>
              </div>
              <p>{cap.description}</p>
            </div>
          ))}
        </div>
      </section>

      <Divider />

      {/* 03 — THINKING */}
      <section className="hm-section">
        <SectionHeader
          eyebrow={copy.thinkingEyebrow}
          symbol="thinking"
          title={copy.thinkingTitle}
          description={copy.thinkingDesc}
          action={
            <Button variant="ghost" onClick={() => setView('thinking')}>
              {copy.openThinking}
              <ArrowUpRight size={14} strokeWidth={1.6} />
            </Button>
          }
        />

        <p className="hm-thinking-note">{copy.thinkingNote}</p>

        <div className="hm-thinking-list">
          {thinking.logs.slice(0, 3).map((log, idx) => (
            <button
              key={log.id}
              type="button"
              className="hm-thinking-row"
              onClick={() => setView('thinking')}
            >
              <span className="hm-row-idx ds-num">0{idx + 1}</span>
              <div className="hm-row-main">
                <span className="hm-row-meta ds-num">
                  {log.project.toUpperCase()} · {log.period}
                </span>
                <span className="hm-row-title">{log.title}</span>
              </div>
              <Tag kind="status" status="in-progress">
                {lang === 'zh' ? '进行中' : 'ONGOING'}
              </Tag>
            </button>
          ))}
        </div>
      </section>

      <Divider />

      {/* 04 — PLAYGROUND */}
      <section className="hm-section">
        <SectionHeader
          eyebrow={copy.playEyebrow}
          symbol="playground"
          title={copy.playTitle}
          description={copy.playDesc}
          action={
            <Button variant="ghost" onClick={() => setView('playground')}>
              {copy.openPlayground}
              <ArrowUpRight size={14} strokeWidth={1.6} />
            </Button>
          }
        />

        <div className="hm-play-grid">
          {copy.playItems.map((item) => (
            <Card
              key={item.title}
              className="hm-play-card"
              role="button"
              tabIndex={0}
              onClick={() => openPlayItem(item.target)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openPlayItem(item.target);
                }
              }}
            >
              <div className="hm-play-top">
                <span className="hm-play-cat">
                  <CategorySymbol id={item.symbol} size={13} />
                  {item.category}
                </span>
                <BrandLogo id={item.brandId} size={20} />
              </div>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
              <span className="hm-work-cta">
                {item.action}
                <ArrowUpRight size={14} strokeWidth={1.6} />
              </span>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
